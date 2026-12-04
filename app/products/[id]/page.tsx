import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export const dynamicParams = false;

export default async function ProductPage({
  params,
}: PageProps<"/products/[id]">) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="catalog-shell product-detail-shell">
      <nav className="product-breadcrumbs" aria-label="Breadcrumb">
        <Link href="/#catalog">Catalog</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <article className="product-detail">
        <div
          className="product-detail-art"
          style={{ backgroundColor: product.accent }}
          aria-hidden="true"
        >
          <span>{product.emoji}</span>
          <small>SHIPYARD / FIELD TESTED</small>
        </div>
        <div className="product-detail-body">
          <Link className="detail-back-link" href="/#catalog">
            <span aria-hidden="true">←</span> Back to the collection
          </Link>
          <p className="catalog-eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="product-detail-tagline">{product.tagline}</p>
          <p className="product-detail-price">${product.price}</p>
          <p className="product-detail-description">{product.description}</p>
          <h2>Details</h2>
          <ul className="product-spec-list">
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
        </div>
      </article>
    </main>
  );
}
