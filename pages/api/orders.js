// Orders endpoint (demo):
// - Accepts order creation requests (from your checkout webhook or admin)
// - Routes order to supplier adapter for fulfillment
import suppliers from '../../lib/suppliers';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const order = req.body;

  // Basic validation
  if (!order || !order.items || !order.customer) return res.status(400).json({ error: 'invalid_order' });

  // For each item, decide supplier (simple single-supplier example)
  try {
    const results = [];
    for (const item of order.items) {
      // Map supplier by supplier_sku, SKU, or product metadata
      const supplierId = item.supplier || 'example-supplier';
      const adapter = suppliers.getAdapter(supplierId);
      if (!adapter) throw new Error(`No adapter for ${supplierId}`);

      // Create supplier order (this should be async and ideally queued/retriable)
      const resp = await adapter.createOrder({
        external_id: order.id || `order-${Date.now()}`,
        items: [item],
        customer: order.customer,
        shipping: order.shipping || {}
      });

      results.push({ supplier: supplierId, response: resp });
    }

    // Persist order + supplier responses in DB (omitted in this prototype)
    return res.status(200).json({ ok: true, results });
  } catch (err) {
    console.error('Order forwarding failed', err);
    return res.status(500).json({ error: 'forwarding_failed', message: err.message });
  }
}