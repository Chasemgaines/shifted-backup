import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function Cookies(){
  return (
    <>
      <Header />
      <div className="section">
        <div className="container">
          <h1 style={{margin:"0 0 12px 0", fontSize:20}}>Cookies</h1>
          <div className="card" style={{padding:16, lineHeight:1.65, opacity:0.95}}>
            <p>We use cookies for essential functionality (sessions, preferences). We may use analytics cookies if enabled to understand site usage.</p>
            <p>You can control cookies via your browser settings.</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
