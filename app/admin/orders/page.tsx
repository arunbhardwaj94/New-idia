const orders = [
  {
    id: "ORD-101",
    customer: "Demo User",
    total: 320,
    paymentType: "COD",
    status: "Pending"
  }
];

export default function AdminOrdersPage() {
  return (
    <section>
      <h1>Manage Orders</h1>
      <div className="grid">
        {orders.map((order) => (
          <article key={order.id} className="card">
            <h3>{order.id}</h3>
            <p>Customer: {order.customer}</p>
            <p>Total: ₹{order.total}</p>
            <p>Payment: {order.paymentType}</p>
            <label>
              Status
              <select defaultValue={order.status}>
                <option>Pending</option>
                <option>Packed</option>
                <option>Out for Delivery</option>
                <option>Delivered</option>
              </select>
            </label>
          </article>
        ))}
      </div>
    </section>
  );
}
