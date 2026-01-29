import Link from "next/link";

export default function CartPage() {
  return (
    <div className="section">
      <div className="container">
        <div className="section__header">
          <h2>Cart</h2>
          <p>Your cart is currently empty.</p>
        </div>
        <Link className="btn" href="/products">Browse products</Link>
      </div>
    </div>
  );
}
