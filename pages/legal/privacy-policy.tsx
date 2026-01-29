import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function PrivacyPolicy(){
  return (
    <>
      <Header />
      <div className="section">
        <div className="container">
          <h1 style={{margin:"0 0 12px 0", fontSize:20}}>Privacy Policy</h1>
          <div className="card" style={{padding:16, lineHeight:1.65, opacity:0.95}}>
            <p><b>Effective date:</b> Jan 27, 2026</p>
            <p>Shifted Offroad (“we”, “us”) operates shiftedoffroad.ca. This policy explains what we collect, how we use it, and your choices.</p>
            <p><b>Information we collect:</b> contact info (name/email/shipping), order details, payment confirmation (processed by Stripe), and basic device/usage data (logs/analytics if enabled).</p>
            <p><b>How we use information:</b> fulfill orders, provide support, prevent fraud, improve the store, and comply with legal obligations.</p>
            <p><b>Payments:</b> payments are processed by Stripe. We do not store full card numbers.</p>
            <p><b>Third parties:</b> we may share limited information with fulfillment/printing partners (e.g., Printful) and shipping carriers to complete your order.</p>
            <p><b>Cookies:</b> we use cookies for site functionality and may use analytics cookies if enabled.</p>
            <p><b>Your choices:</b> you can request access/correction/deletion where applicable by contacting support.</p>
            <p><b>Contact:</b> Kelowna, BC, Canada. Use the Contact page.</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
