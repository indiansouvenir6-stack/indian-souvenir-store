import { Link, useNavigate } from "react-router-dom";

import { cartTotal, useAppStore } from "../features/store";
import { createCheckoutSession } from "../services/checkoutService";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export function CartPage() {
  const cart = useAppStore((state) => state.cart);
  const user = useAppStore((state) => state.user);
  const updateQuantity = useAppStore((state) => state.updateQuantity);
  const removeFromCart = useAppStore((state) => state.removeFromCart);
  const clearCart = useAppStore((state) => state.clearCart);

  const navigate = useNavigate();

  const total = cartTotal(cart);

  async function handleCheckout() {
    if (!user) {
      navigate("/login");
      return;
    }

    if (cart.length === 0) {
      return;
    }

    try {
      const order = await createCheckoutSession(cart);
      const sdkLoaded = await loadRazorpaySdk();

      if (!sdkLoaded || !window.Razorpay) {
        alert("Unable to load Razorpay SDK. Please check your internet connection.");
        return;
      }

      const razorpay = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: order.name,
        description: order.description,
        order_id: order.orderId,
        prefill: order.prefill,
        theme: order.theme,
        handler: () => {
          clearCart();
          navigate("/checkout/success");
        }
      });

      razorpay.open();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to start checkout");
    }
  }

  return (
    <section>
      <div className="section-head">
        <h1>Cart</h1>
        <p className="muted">Review your selected souvenirs before secure checkout.</p>
      </div>
      {cart.length === 0 ? (
        <div className="empty-card">
          <p>Your cart is empty.</p>
          <Link className="btn" to="/">
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <article key={item.id} className="cart-item">
                <img
                  src={item.image ?? "/images/placeholder.svg"}
                  alt={item.title}
                  style={{ objectPosition: item.imagePosition ?? "center" }}
                  onError={(event) => {
                    event.currentTarget.src = "/images/placeholder.svg";
                  }}
                />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.category}</p>
                  <strong>INR {item.price.toLocaleString("en-IN")}</strong>
                </div>
                <div className="qty-control">
                  <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    +
                  </button>
                </div>
                <button className="btn btn-outline" type="button" onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </article>
            ))}
          </div>

          <aside className="summary-card">
            <h2>Order Summary</h2>
            <p>Total: INR {total.toLocaleString("en-IN")}</p>
            <button className="btn" type="button" onClick={handleCheckout}>
              Checkout
            </button>
            <button className="btn btn-outline" type="button" onClick={clearCart}>
              Clear cart
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}

async function loadRazorpaySdk(): Promise<boolean> {
  if (window.Razorpay) return true;

  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}
