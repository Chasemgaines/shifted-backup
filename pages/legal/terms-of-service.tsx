import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function Terms(){
  return (
    <>
      <Header />
      <div className="section">
        <div className="container">
          <h1 style={{margin:"0 0 12px 0", fontSize:20}}>Terms of Service</h1>
          <div className="card" style={{padding:16, lineHeight:1.65, opacity:0.95}}>
            <p>By using shiftedoffroad.ca you agree to these terms.</p>
            <p><b>Orders:</b> all orders are subject to acceptance and availability. We may cancel/refund if pricing or inventory is incorrect.</p>
            <p><b>Pricing:</b> prices are shown in the store. Taxes and shipping may apply at checkout.</p>
            <p><b>Fitment:</b> “Shop by Vehicle” is a convenience tool. You are responsible for confirming compatibility before purchase.</p>
            <p><b>Returns:</b> see the Refund Policy.</p>
            <p><b>Limitation of liability:</b> to the maximum extent permitted by law, we are not liable for indirect damages.</p>
            <p><b>Governing law:</b> British Columbia, Canada (as applicable).</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
