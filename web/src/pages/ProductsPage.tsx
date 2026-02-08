import { FormEvent, useEffect, useMemo, useState } from "react";

import { CategoryFilter } from "../components/CategoryFilter";
import { ProductCard } from "../components/ProductCard";
import type { Product } from "../features/types";
import { getProducts } from "../services/productService";

export function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    void loadProducts();
  }, []);

  async function loadProducts() {
    setLoading(true);
    setError(null);
    try {
      setProducts(await getProducts());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load products");
    } finally {
      setLoading(false);
    }
  }

  const categories = useMemo(() => {
    const unique = new Set(products.map((product) => product.category));
    return ["All", ...Array.from(unique)];
  }, [products]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => {
      const categoryOk = activeCategory === "All" || product.category === activeCategory;
      const queryOk =
        !query ||
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return categoryOk && queryOk;
    });
  }, [products, activeCategory, search]);

  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <section>
      <div className="hero hero-grid">
        <div>
          <p className="eyebrow">Cultural Collection</p>
          <h1>Bring India home with handcrafted souvenirs.</h1>
          <p>From Jaipur textiles to Kerala spices, discover timeless pieces for gifts and memory shelves.</p>
          <div className="hero-meta">
            <div>
              <strong>{products.length}+</strong>
              <span>Curated items</span>
            </div>
            <div>
              <strong>4.8/5</strong>
              <span>Customer rating</span>
            </div>
            <div>
              <strong>Pan-India</strong>
              <span>Express delivery</span>
            </div>
          </div>
        </div>
        <div className="hero-image-wrap">
          <img src="/images/hero-store.jpg" alt="Indian handicraft market display" className="hero-image" />
        </div>
      </div>

      <div className="shop-controls">
        <form className="search-form" onSubmit={onSearch}>
          <input
            type="search"
            placeholder="Search by title, category, or description"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </form>

        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onChange={setActiveCategory}
        />

        <div className="results-row">
          <p>{filtered.length} items available</p>
          {activeCategory !== "All" ? <p>Category: {activeCategory}</p> : <p>All categories</p>}
        </div>
      </div>

      {loading && <p className="muted">Loading products...</p>}
      {error && <p className="error-text">{error}</p>}

      <div className="products-grid">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {!loading && filtered.length === 0 && <p>No souvenirs found. Try another filter.</p>}
    </section>
  );
}
