import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function FAQ(){
  return (
    <>
      <Header />
      <div className="section">
        <div className="container">
          <h1 style={{margin:"0 0 12px 0", fontSize:20}}>FAQ</h1>
          <div className="card" style={{padding:16, lineHeight:1.65, opacity:0.95}}>
            <p><b>Where are you located?</b> Kelowna, BC, Canada.</p>
            <p><b>How do I check fitment?</b> Use Shop by Vehicle and confirm product details before purchase.</p>
            <p><b>Who processes payments?</b> Stripe.</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
