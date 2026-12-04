import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container detail-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/#collection">Collection</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>
      <article className="product-detail">
        <div className={`product-detail__art product-detail__art--${product.tone}`}>
          <span className="product-detail__art-label">SHIPYARD · FIELD GOODS</span>
          <span className="product-detail__icon" aria-hidden="true">{product.icon}</span>
          <span className="product-detail__art-index">NO. {String(products.indexOf(product) + 1).padStart(2, "0")}</span>
        </div>
        <div className="product-detail__content">
          <p className="eyebrow">{product.category} · {product.badge}</p>
          <h1>{product.name}</h1>
          <p className="product-detail__price">${product.price}</p>
          <p className="product-detail__description">{product.description}</p>
          <div className="product-detail__material">
            <span>Made with</span>
            <strong>{product.material}</strong>
          </div>
          <div className="product-detail__rule" />
          <h2>Out there details</h2>
          <ul className="product-detail__highlights">
            {product.highlights.map((highlight) => (
              <li key={highlight}><span aria-hidden="true">✳</span>{highlight}</li>
            ))}
          </ul>
          <Link className="button button--dark product-detail__back" href="/#collection">
            Back to the collection <span aria-hidden="true">↗</span>
          </Link>
          <p className="product-detail__footnote">Free shipping on orders over $75 · 30-day easy returns</p>
        </div>
      </article>
    </div>
  );
}
