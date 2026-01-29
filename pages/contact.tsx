import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <>
      <Header />
      <div className="section">
        <div className="container">
          <h1 style={{margin:"0 0 10px 0", fontSize:20}}>Contact</h1>
          <div className="card" style={{padding:16, lineHeight:1.55}}>
            <div style={{fontWeight:800, marginBottom:6}}>Shifted Offroad</div>
            <div>Kelowna, BC, Canada</div>
            <div style={{marginTop:10, opacity:0.9}}>
              Email: support@shiftedoffroad.ca (replace with your real support email)
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
