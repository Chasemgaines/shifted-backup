import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function Warranty(){
  return (
    <>
      <Header />
      <div className="section">
        <div className="container">
          <h1 style={{margin:"0 0 12px 0", fontSize:20}}>Warranty</h1>
          <div className="card" style={{padding:16, lineHeight:1.65, opacity:0.95}}>
            <p>Warranty coverage varies by manufacturer. If a product is defective, contact support with your order number and photos.</p>
            <p>We will help coordinate with the manufacturer/fulfillment partner where applicable.</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
