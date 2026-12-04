import type { Metadata } from "next";
import ProductGrid from "./components/ProductGrid";
import { products } from "./data/products";

const categories = [...new Set(products.map((product) => product.category))];

export const metadata: Metadata = {
  title: "ShipYard | Outdoor Gear for the Get-Out-There",
  description: "Thoughtful outdoor essentials for open water, open trails, and open weekends.",
};

export default function Home() {
  return (
    <div className="container home-page">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__copy">
          <p className="eyebrow"><span className="eyebrow__dot" /> Gear for the get-out-there</p>
          <h1 id="hero-title">A little farther.<br />A lot more <em>you.</em></h1>
          <p className="hero__description">
            Thoughtful outdoor essentials for days that start early and stories that last.
            Find your next favorite piece of gear.
          </p>
          <a className="button button--dark" href="#collection">
            Shop the collection <span aria-hidden="true">↓</span>
          </a>
          <div className="hero__note">
            <span className="hero__note-mark" aria-hidden="true">✳</span>
            <span>Made for open water, open trails, and open weekends.</span>
          </div>
        </div>
        <div className="hero__visual" aria-label="Outdoor gear picked for the weekend">
          <div className="hero__sun" />
          <span className="hero__visual-kicker">THE WEEKEND KIT · 01</span>
          <span className="hero__visual-icon" aria-hidden="true">🏄</span>
          <div className="hero__visual-caption">
            <span>Find your outside</span>
            <span aria-hidden="true">↗</span>
          </div>
          <span className="hero__visual-stamp" aria-hidden="true">FIELD<br />READY</span>
        </div>
      </section>

      <section className="collection" id="collection" aria-labelledby="collection-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Good gear, good days</p>
            <h2 id="collection-title">The collection<span>.</span></h2>
          </div>
          <p className="section-heading__aside">Considered essentials, ready for wherever you’re headed next.</p>
        </div>
        <div className="category-list" aria-label="Product categories">
          <span className="category-chip category-chip--active">All gear <span>{products.length}</span></span>
          {categories.map((category) => (
            <span className="category-chip" key={category}>{category}</span>
          ))}
        </div>
        <ProductGrid products={products} />
      </section>

      <section className="closing-note" aria-label="Our promise">
        <span aria-hidden="true">✳</span>
        <p>Less stuff. Better adventures.</p>
        <span className="closing-note__small">That’s the whole idea.</span>
      </section>
    </div>
  );
}
