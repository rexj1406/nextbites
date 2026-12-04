import Link from "next/link";

export default function NotFound() {
  return (
    <main className="catalog-shell catalog-not-found">
      <section className="not-found-card">
        <p className="catalog-eyebrow">404 / WRONG TURN</p>
        <h1>That piece is out of stock.</h1>
        <p>We couldn&apos;t find that product. It may have moved on.</p>
        <Link className="catalog-hero-link" href="/#catalog">
          Back to the collection <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  );
}
