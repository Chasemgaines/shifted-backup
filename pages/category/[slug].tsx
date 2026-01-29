import { useRouter } from "next/router";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ShopByVehicle from "../../components/ShopByVehicle";
import ProductGrid, { Product } from "../../components/ProductGrid";
import { useEffect, useMemo, useState } from "react";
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

export default function CategoryPage() {
  const router = useRouter();
  const slug = typeof router.query.slug === "string" ? router.query.slug : "";

  const [saved, setSaved] = useState<{year?:string;make?:string;model?:string;trim?:string}>({});

  useEffect(() => {
    try {
      const ls = JSON.parse(localStorage.getItem("vehicleSelection") || "{}");
      setSaved(ls || {});
    } catch {
      setSaved({});
    }
  }, []);

  const products: Product[] = useMemo(() => {
    const rows = productsData as ProductRecord[];
    const normalizedSlug = slug.toLowerCase();
    const filtered = normalizedSlug
      ? rows.filter((p) => {
          const cats = Array.isArray(p.categories)
            ? p.categories
            : p.category
              ? [p.category]
              : [];
          return cats.some((c) => c.toLowerCase() === normalizedSlug);
        })
      : rows;
    return filtered.map((p) => ({
      id: p.id,
      name: p.title,
      price: `$${p.price.toFixed(2)}`,
      image: p.image,
    }));
  }, [slug]);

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
                router.push({ pathname: router.asPath });
              }}
            />
          </div>

          <div>
            <h1 style={{margin:"0 0 10px 0", fontSize:20, textTransform:"capitalize"}}>{slug}</h1>
            {products.length === 0 && (
              <div className="card" style={{ padding: 12, marginBottom: 12 }}>
                No products in this category yet.
              </div>
            )}
            <ProductGrid products={products} />
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
