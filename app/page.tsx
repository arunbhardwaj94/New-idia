import Link from "next/link";
import { categories, products } from "@/lib/mock-data";
import { ProductCard } from "@/components/ProductCard";

export default function HomePage() {
  return (
    <section>
      <h1>Groceries delivered in 30-60 mins</h1>
      <p>Serving Bastar Maart customers within town delivery radius.</p>

      <h2>Categories</h2>
      <div className="chip-row">
        {categories.map((category) => (
          <Link key={category} href={`/products?category=${encodeURIComponent(category)}`} className="chip">
            {category}
          </Link>
        ))}
      </div>

      <h2>Popular products</h2>
      <div className="grid">
        {products.slice(0, 4).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
