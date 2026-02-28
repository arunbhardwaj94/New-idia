import Link from "next/link";

export default function CheckoutPage() {
  return (
    <section>
      <h1>Checkout</h1>
      <form className="form">
        <label>
          Full Name
          <input name="name" placeholder="Your full name" required />
        </label>
        <label>
          Phone
          <input name="phone" placeholder="10 digit mobile number" required />
        </label>
        <label>
          Address
          <textarea name="address" placeholder="House no, area, landmark" required />
        </label>
        <label>
          Payment Type
          <input value="Cash on Delivery (COD)" readOnly />
        </label>
        <Link href="/order-confirmation" className="button">Place order</Link>
      </form>
    </section>
  );
}
