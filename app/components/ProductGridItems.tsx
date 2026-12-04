"use client";

import ProductCard from "./ProductCard";
import type { Product } from "../data/products";

type ProductGridItemsProps = {
  products: Product[];
};

export default function ProductGridItems({ products }: ProductGridItemsProps) {
  return products.map((product) => (
    <ProductCard key={product.id} product={product} />
  ));
}
