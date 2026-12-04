import Link from "next/link";

export default function NavBar() {
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="ShipYard home">
          <span className="brand-mark" aria-hidden="true">
            S
          </span>
          <span>ShipYard</span>
        </Link>
        <div className="nav-links">
          <Link className="nav-link nav-link-active" href="/#catalog">
            Catalog
          </Link>
          <Link className="nav-link" href="/#about">
            About
          </Link>
        </div>
        <Link className="nav-cta" href="/#catalog">
          Explore gear <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </header>
  );
}
