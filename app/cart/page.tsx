import Link from "next/link";
import { products } from "@/lib/mock-data";

export default function CartPage() {
  const item = products[0];
  const quantity = 1;
  const subtotal = item.price * quantity;

  return (
    <section>
      <h1>Cart</h1>
      <div className="card">
        <h3>{item.name}</h3>
        <p>Qty: {quantity}</p>
        <p>Subtotal: ₹{subtotal}</p>
      </div>
      <p><strong>Total:</strong> ₹{subtotal}</p>
      <Link className="button" href="/checkout">Proceed to checkout</Link>
    </section>
  );
}
