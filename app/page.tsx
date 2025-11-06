import { products } from "../lib/products";
import ProductCard from "../components/ProductCard";

export default function HomePage() {
  return (
    <div>
      <section className="hero">
        <h1 className="hero-title">Elevate your wardrobe</h1>
        <p className="hero-subtitle">Timeless essentials designed for comfort and style.</p>
      </section>
      <section>
        <h2 className="section-title">Featured Products</h2>
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
