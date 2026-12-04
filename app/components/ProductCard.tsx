import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}>
      <div className={`product-card__art product-card__art--${product.tone}`}>
        <span className="product-card__badge">{product.badge}</span>
        <span className="product-card__icon" aria-hidden="true">
          {product.icon}
        </span>
        <span className="product-card__art-label">WEEKEND FIELD GEAR</span>
      </div>
      <div className="product-card__content">
        <div className="product-card__eyebrow">
          <span>{product.category}</span>
          <span className="product-card__price">${product.price}</span>
        </div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <span className="product-card__link">
          Explore gear <span aria-hidden="true">↗</span>
        </span>
      </div>
    </Link>
  );
}
