export default function Loading() {
  return (
    <section className="not-found container" role="status" aria-live="polite" aria-busy="true">
      <span className="not-found__mark" aria-hidden="true">✳</span>
      <p className="eyebrow">Getting things ready</p>
      <h1>Loading your<br /><em>next adventure.</em></h1>
    </section>
  );
}
