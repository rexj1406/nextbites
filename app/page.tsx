import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export default function HomePage() {
  return (
    <main className="catalog-shell">
      <section className="catalog-hero" aria-labelledby="hero-title">
        <div className="catalog-hero-copy">
          <p className="catalog-eyebrow">
            <span className="catalog-eyebrow-dot" />
            A FEW GOOD THINGS, BUILT TO GO
          </p>
          <h1 id="hero-title">
            Good gear for
            <br />
            <span>the long way.</span>
          </h1>
          <p className="catalog-hero-description">
            Considered essentials for people who build, run, and explore.
            Find your next everyday favorite.
          </p>
          <a className="catalog-hero-link" href="#catalog">
            Browse the collection <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="catalog-hero-art" aria-hidden="true">
          <div className="hero-art-sun" />
          <span className="hero-art-label">FIELD NOTES / 001</span>
          <span className="hero-art-emoji">🎒</span>
          <span className="hero-art-caption">MADE FOR THE EVERYDAY</span>
        </div>
      </section>
      <section
        className="catalog-section"
        id="catalog"
        aria-labelledby="catalog-title"
      >
        <div className="catalog-section-heading">
          <div>
            <p className="catalog-eyebrow">THE SHIPYARD EDIT</p>
            <h2 id="catalog-title">Ready when you are.</h2>
          </div>
          <span className="catalog-count">
            {String(products.length).padStart(2, "0")} PIECES
          </span>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      <footer className="catalog-footer" id="about">
        <span className="footer-wordmark">ShipYard</span>
        <p>Good gear. More out there.</p>
        <span>Considered essentials for everyday adventures.</span>
      </footer>
    </main>
  );
}
