import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found container">
      <span className="not-found__mark" aria-hidden="true">?</span>
      <p className="eyebrow">Looks like a wrong turn</p>
      <h1>That gear isn’t<br /><em>on the map.</em></h1>
      <p className="not-found__description">
        We couldn’t find that product. It may have moved on to its next adventure.
      </p>
      <Link className="button button--dark" href="/#collection">
        Browse all gear <span aria-hidden="true">↗</span>
      </Link>
    </section>
  );
}
