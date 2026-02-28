import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/mock-data";

export default async function ProductsPage({
  searchParams
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const filtered = category ? products.filter((p) => p.category === category) : products;

  return (
    <section>
      <h1>Products</h1>
      <p>{category ? `Showing category: ${category}` : "All products"}</p>
      <div className="grid">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
