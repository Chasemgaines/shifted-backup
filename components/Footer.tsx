import Link from "next/link";
import { CATEGORIES, slugifyCategory } from "./categories";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <img src="/logo.png" alt="Shifted Offroad" style={{height:54, width:"auto", display:"block", marginBottom:10}} />
          <div style={{opacity:0.9, fontSize:13, lineHeight:1.45}}>
            Shifted Offroad (Kelowna, BC). Parts and accessories with a clean fitment-first shopping flow.
          </div>
        </div>

        <div>
          <h4>Categories</h4>
          {CATEGORIES.map((c) => (
            <Link key={c} href={`/category/${slugifyCategory(c)}`}>{c}</Link>
          ))}
        </div>

        <div>
          <h4>Support</h4>
          <Link href="/contact">Contact</Link>
          <Link href="/legal/faq">FAQ</Link>
          <Link href="/legal/warranty">Warranty</Link>
        </div>

        <div>
          <h4>Legal</h4>
          <Link href="/legal/privacy-policy">Privacy Policy</Link>
          <Link href="/legal/terms-of-service">Terms of Service</Link>
          <Link href="/legal/refund-policy">Refund Policy</Link>
          <Link href="/legal/cookies">Cookies</Link>
        </div>
      </div>

      <div className="footer__payments">
        <div className="container footer__payments-inner">
          <div>Secure checkout powered by trusted processors.</div>
          <div className="footer__payment-logos">
            <img src="/assets/payments/visa.png" alt="Visa" />
            <img src="/assets/payments/visa-alt.png" alt="Visa" />
            <img src="/assets/payments/stripe.png" alt="Stripe" />
            <img src="/assets/payments/paypal.png" alt="PayPal" />
          </div>
        </div>
      </div>
    </footer>
  );
}
