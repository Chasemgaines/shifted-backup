import Header from "../components/Header";
import Footer from "../components/Footer";

export default function FAQ() {
  return (
    <>
      <Header />
      <main className="so-main">
        <h1>FAQ</h1>
        <p><strong>When will my order ship?</strong><br/>Production and shipping timelines vary by product and destination.</p>
        <p><strong>Do you ship to Canada?</strong><br/>Yes. Duties/taxes may apply depending on the product and carrier.</p>
      </main>
      <Footer />
    </>
  );
}
