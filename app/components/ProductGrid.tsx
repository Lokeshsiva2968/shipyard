"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { Product } from "../data/products";

type ProductGridProps = {
  products: Product[];
};

function ProductGridSkeleton({ count }: { count: number }) {
  return Array.from({ length: count }, (_, index) => (
    <div className="product-grid__skeleton-card" key={index} aria-hidden="true">
      <div className="product-grid__skeleton-art" />
      <div className="product-grid__skeleton-content">
        <div className="product-grid__skeleton-meta">
          <span className="product-grid__skeleton-bar" />
          <span className="product-grid__skeleton-bar" />
        </div>
        <span className="product-grid__skeleton-bar product-grid__skeleton-title" />
        <span className="product-grid__skeleton-bar product-grid__skeleton-description" />
        <span className="product-grid__skeleton-bar product-grid__skeleton-description--short" />
        <div className="product-grid__skeleton-link">
          <span className="product-grid__skeleton-bar" />
        </div>
      </div>
    </div>
  ));
}

const ProductGridItems = dynamic(() => import("./ProductGridItems"), {
  loading: () => <ProductGridSkeleton count={8} />,
});

export default function ProductGrid({ products }: ProductGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px" },
    );

    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="product-grid" ref={gridRef} aria-busy={!shouldLoad}>
      {shouldLoad ? (
        <ProductGridItems products={products} />
      ) : (
        <ProductGridSkeleton count={products.length} />
      )}
    </div>
  );
}
