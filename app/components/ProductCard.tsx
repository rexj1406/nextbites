import Link from "next/link";
import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}>
      <div
        className="product-card-art"
        style={{ backgroundColor: product.accent }}
        aria-hidden="true"
      >
        <span className="product-card-emoji">{product.emoji}</span>
        <span className="product-card-arrow">↗</span>
      </div>
      <div className="product-card-body">
        <span className="product-category">{product.category}</span>
        <div className="product-card-title-row">
          <h3>{product.name}</h3>
          <span className="product-card-price">${product.price}</span>
        </div>
        <p>{product.tagline}</p>
      </div>
    </Link>
  );
}
