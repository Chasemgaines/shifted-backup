import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function Refunds(){
  return (
    <>
      <Header />
      <div className="section">
        <div className="container">
          <h1 style={{margin:"0 0 12px 0", fontSize:20}}>Refund Policy</h1>
          <div className="card" style={{padding:16, lineHeight:1.65, opacity:0.95}}>
            <p><b>General:</b> returns may be accepted within 30 days of delivery for unused items in original packaging, unless otherwise stated.</p>
            <p><b>Custom/printed items:</b> some items (including print-on-demand) may be non-returnable unless defective or incorrect.</p>
            <p><b>Defects/damage:</b> contact us within noted time after delivery with photos and order number.</p>
            <p><b>Refund timing:</b> approved refunds are issued to the original payment method (Stripe) after inspection/approval.</p>
            <p><b>Shipping:</b> shipping fees are generally non-refundable unless the error is ours.</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
