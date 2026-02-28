import Link from "next/link";

export default function AdminPage() {
  return (
    <section>
      <h1>Admin Panel</h1>
      <p>Phase 1 admin actions for a single warehouse/store.</p>
      <div className="chip-row">
        <Link className="chip" href="/admin/products">Manage Products</Link>
        <Link className="chip" href="/admin/orders">Manage Orders</Link>
      </div>
    </section>
  );
}
