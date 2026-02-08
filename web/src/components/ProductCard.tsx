import type { Product } from "../features/types";
import { useAppStore } from "../features/store";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const addToCart = useAppStore((state) => state.addToCart);
  const toggleWishlist = useAppStore((state) => state.toggleWishlist);
  const wishlist = useAppStore((state) => state.wishlist);

  const wished = wishlist.includes(product.id);

  return (
    <article className="product-card">
      <div className="image-wrap">
        <img
          src={product.image ?? "/images/placeholder.svg"}
          alt={product.title}
          loading="lazy"
          style={{ objectPosition: product.imagePosition ?? "center" }}
          onError={(event) => {
            event.currentTarget.src = "/images/placeholder.svg";
          }}
        />
        <span className="image-tag">New Arrival</span>
      </div>
      <div className="card-body">
        <div className="card-head">
          <span className="chip">{product.category}</span>
          <span className="muted">Artisan pick</span>
        </div>
        <h3 title={product.title}>{product.title}</h3>
        <p>{product.description}</p>
        <div className="price-row">
          <div className="price-block">
            <strong>INR {product.price.toLocaleString("en-IN")}</strong>
            <small>Inclusive of taxes</small>
          </div>
          <div className="actions">
            <button
              type="button"
              className={`btn btn-outline ${wished ? "is-wished" : ""}`}
              onClick={() => toggleWishlist(product.id)}
            >
              {wished ? "Wishlisted" : "Wishlist"}
            </button>
            <button type="button" className="btn" onClick={() => addToCart(product)}>
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
