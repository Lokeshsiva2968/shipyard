import Link from "next/link";
import Image from "next/image";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}>
      <div className={`product-card__art product-card__art--${product.tone}`}>
        <Image
          className="product-card__image"
          src={`/shipyard${product.image}`}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 620px) 50vw, (max-width: 1200px) 33vw, 360px"
        />
        <span className="product-card__badge">{product.badge}</span>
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
