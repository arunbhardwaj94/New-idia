import { products } from "@/lib/mock-data";

export default function AdminProductsPage() {
  return (
    <section>
      <h1>Manage Products</h1>
      <form className="form card">
        <label>Product Name<input name="name" required /></label>
        <label>Price<input name="price" type="number" required /></label>
        <label>Category<input name="category" required /></label>
        <label>Stock<input name="stock" type="number" required /></label>
        <label>Image URL<input name="imageUrl" /></label>
        <button type="submit" className="button">Add Product</button>
      </form>

      <div className="grid">
        {products.map((p) => (
          <article key={p.id} className="card">
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <p>Stock: {p.stock}</p>
            <div className="actions">
              <button>Edit</button>
              <button>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
