import { useEffect, useMemo, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ShopByVehicle from "../../components/ShopByVehicle";
import ProductGrid, { Product } from "../../components/ProductGrid";
import { useRouter } from "next/router";
import productsData from "../../data/products.json";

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

function getQueryString(q: any, key: string) {
  const v = q?.[key];
  return typeof v === "string" ? v : "";
}

export default function AllProducts() {
  const router = useRouter();

  const [saved, setSaved] = useState<{year?:string;make?:string;model?:string;trim?:string}>({});

  useEffect(() => {
    // priority: URL query -> localStorage
    const qSel = {
      year: getQueryString(router.query, "year"),
      make: getQueryString(router.query, "make"),
      model: getQueryString(router.query, "model"),
      trim: getQueryString(router.query, "trim"),
    };
    if (qSel.year && qSel.make && qSel.model && qSel.trim) {
      setSaved(qSel);
      localStorage.setItem("vehicleSelection", JSON.stringify(qSel));
      return;
    }
    try {
      const ls = JSON.parse(localStorage.getItem("vehicleSelection") || "{}");
      setSaved(ls || {});
    } catch {
      setSaved({});
    }
  }, [router.query]);

  const products: Product[] = useMemo(() => {
    const rows = productsData as ProductRecord[];
    return rows.map((p) => ({
      id: p.id,
      name: p.title,
      price: `$${p.price.toFixed(2)}`,
      image: p.image,
    }));
  }, []);

  return (
    <>
      <Header />

      <div className="section">
        <div className="container layout-2col">
          <div>
            <ShopByVehicle
              vertical
              initial={saved}
              onSearch={(sel) => {
                localStorage.setItem("vehicleSelection", JSON.stringify(sel));
                router.push({ pathname: "/products", query: sel });
              }}
            />
          </div>

          <div>
            <div style={{display:"flex", alignItems:"baseline", justifyContent:"space-between", gap:12, marginBottom:10}}>
              <h1 style={{margin:0, fontSize:20}}>All Products</h1>
              <div style={{opacity:0.85, fontSize:12}}>
                {saved?.year && saved?.make && saved?.model && saved?.trim
                  ? `Fitment: ${saved.year} ${saved.make} ${saved.model} ${saved.trim}`
                  : "Pick a vehicle to filter fitment"}
              </div>
            </div>

            <ProductGrid products={products} />
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
