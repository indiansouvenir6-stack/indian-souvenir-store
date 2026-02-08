import { Link } from "react-router-dom";

export function CheckoutSuccessPage() {
  return (
    <section className="empty-card">
      <h1>Payment successful</h1>
      <p>Your order was placed successfully through Stripe Checkout.</p>
      <Link className="btn" to="/">
        Back to shop
      </Link>
    </section>
  );
}