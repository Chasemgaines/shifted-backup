import { useRouter } from "next/router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CategoryGrid from "../components/CategoryGrid";
import ShopByVehicle from "../components/ShopByVehicle";

export default function Home() {
  const router = useRouter();

  return (
    <>
      <Header />

      <div className="section section--sbv">
        <div className="container">
          <ShopByVehicle
            onSearch={(sel) => {
              // persist and go to all products
              localStorage.setItem("vehicleSelection", JSON.stringify(sel));
              router.push({
                pathname: "/products",
                query: sel,
              });
            }}
            backgroundImage="/assets/features/sbvoff.png"
          />
        </div>
      </div>

      <CategoryGrid />

      <section className="section section--media">
        <div className="container">
          <div className="section__header">
            <h2>Trail Reels</h2>
            <p>Short clips from recent installs and dusty test runs.</p>
          </div>
          <div className="media-grid">
            <div className="media-card">
              <video autoPlay muted loop playsInline preload="metadata">
                <source src="/assets/videos/hero-2.mov" type="video/quicktime" />
              </video>
            </div>
            <div className="media-card">
              <video autoPlay muted loop playsInline preload="metadata">
                <source src="/assets/videos/hero-3.mov" type="video/quicktime" />
              </video>
            </div>
            <div className="media-card">
              <img src="/assets/categories/cat-tools.png" alt="Garage-ready tools" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
