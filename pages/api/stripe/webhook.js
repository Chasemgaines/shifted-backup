// Stripe webhook handler
import Stripe from 'stripe';
import axios from 'axios';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const config = {
  api: {
    bodyParser: false // Stripe recommends raw body for signature verification
  }
};

const getRawBody = async (req) => {
  return new Promise((resolve, reject) => {
    let data = [];
    req.on('data', chunk => data.push(chunk));
    req.on('end', () => resolve(Buffer.concat(data)));
    req.on('error', err => reject(err));
  });
};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const sig = req.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  let event;

  try {
    const rawBody = await getRawBody(req);
    event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret);
  } catch (err) {
    console.error('Webhook signature verification failed.', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the checkout.session.completed event
  if (event.type === 'checkout.session.completed') {
    try {
      const session = event.data.object;

      // Retrieve full session with line items
      const fullSession = await stripe.checkout.sessions.retrieve(session.id, {
        expand: ['line_items']
      });

      const lineItems = fullSession.line_items.data.map(li => ({
        name: li.description || li.price.product,
        qty: li.quantity,
        price: (li.price.unit_amount || 0) / 100,
        currency: li.price.currency,
        supplier_sku: li.price.product, // you may map product metadata instead
        metadata: li.price.product ? {} : {}
      }));

      // Build customer/shipping object (extend as needed)
      const order = {
        id: fullSession.id,
        paid: fullSession.payment_status === 'paid',
        total: fullSession.amount_total / 100,
        currency: fullSession.currency,
        customer: {
          // Stripe Checkout may not include customer details; expand or use metadata in production
          email: fullSession.customer_details?.email || '',
          name: `${fullSession.customer_details?.name || ''}`.trim()
        },
        shipping: {
          address: fullSession.customer_details?.address || {},
        },
        items: lineItems
      };

      // Forward the order to our orders endpoint for supplier routing
      const forwardUrl = `${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/orders`;
      // If running server-side (production), you can import order handler directly instead of HTTP
      await axios.post(forwardUrl, order, { timeout: 10000 });

      console.log('Order forwarded from webhook:', order.id);
    } catch (err) {
      console.error('Error processing checkout.session.completed:', err);
      // don't fail the webhook: return 200 to Stripe but log the error and alert admin
    }
  }

  res.status(200).json({ received: true });
}