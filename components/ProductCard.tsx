import Link from "next/link";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card">
      <p className="category">{product.category}</p>
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <p className="stock">Stock: {product.stock}</p>
      <Link href={`/products/${product.id}`} className="button">View</Link>
    </article>
  );
}
