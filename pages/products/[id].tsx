import { useRouter } from "next/router";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import productsData from "../../data/products.json";
import axios from "axios";

type ProductRecord = {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  supplier_sku?: string;
  categories?: string[];
  category?: string;
};

export default function ProductPage() {
  const router = useRouter();
  const id = typeof router.query.id === "string" ? router.query.id : "";

  const products = productsData as ProductRecord[];
  const product = products.find((p) => p.id === id);

  async function buy() {
    if (!product) return;
    const res = await axios.post("/api/stripe/checkout-session", { productId: product.id, qty: 1 });
    if (res.data && res.data.url) {
      window.location.href = res.data.url;
    } else {
      alert("Failed to create checkout session.");
    }
  }

  return (
    <>
      <Header />
      <div className="section">
        <div className="container">
          {!product ? (
            <div className="card" style={{ padding: 16 }}>
              Product not found.
            </div>
          ) : (
            <div className="card" style={{ padding: 16, display: "grid", gap: 16 }}>
              <div style={{ display: "grid", gap: 10 }}>
                <h1 style={{ margin: 0 }}>{product.title}</h1>
                <img src={product.image} alt={product.title} style={{ width: 320, maxWidth: "100%" }} />
                <div style={{ opacity: 0.9 }}>{product.description}</div>
                <div style={{ fontWeight: 800 }}>${product.price.toFixed(2)}</div>
                <button className="btn" onClick={buy}>Buy (Checkout)</button>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
