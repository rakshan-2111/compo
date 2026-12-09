'use client';

import { useState } from 'react';
import Link from 'next/link';
import { productsData, type ProductItem } from '@/data/products';
import { ProductDemoContainer } from '@/components/products/demos/registry';

export function ProductsDirectory() {
  const [hoveredProduct, setHoveredProduct] = useState<ProductItem | null>(null);

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      {/* Numbered hairline list */}
      <div className="divide-y divide-rule border-y border-rule lg:col-span-7">
        {productsData.map((product) => (
          <Link
            key={product.slug}
            href={`/products/${product.slug}`}
            onMouseEnter={() => setHoveredProduct(product)}
            onMouseLeave={() => setHoveredProduct(null)}
            onFocus={() => setHoveredProduct(product)}
            className="group grid grid-cols-12 items-baseline gap-4 py-7 sm:py-8"
          >
            <span className="col-span-2 text-xs tracking-[0.2em] text-gold sm:col-span-1">
              {product.number}
            </span>
            <div className="col-span-8 sm:col-span-5">
              <span className="block font-serif text-2xl font-light tracking-[-0.015em] text-ink transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 group-hover:text-gold sm:text-3xl">
                {product.name}
              </span>
              <span className="mt-1 block text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                {product.category}
              </span>
            </div>
            <span className="col-span-10 col-start-3 text-sm leading-relaxed text-ink-muted sm:col-span-5 sm:col-start-auto">
              {product.summary}
            </span>
            <span
              aria-hidden="true"
              className="col-span-2 col-start-11 row-start-1 text-right text-base text-ink transition-transform duration-500 group-hover:translate-x-1 sm:col-span-1 sm:col-start-auto sm:row-start-auto"
            >
              →
            </span>
          </Link>
        ))}
      </div>

      {/* Desktop sticky framed live animation preview */}
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28">
          {hoveredProduct ? (
            <div className="border border-rule bg-paper">
              <ProductDemoContainer
                slug={hoveredProduct.slug}
                productName={hoveredProduct.name}
                compact
              />
              <div className="flex items-center justify-between border-t border-rule px-5 py-4 text-xs">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-gold">
                    {hoveredProduct.number} — {hoveredProduct.name}
                  </span>
                  <span className="mt-1 block text-ink-muted">
                    {hoveredProduct.demoDurationLabel}
                  </span>
                </div>
                <span className="uppercase tracking-[0.18em] text-ink">Open demo →</span>
              </div>
            </div>
          ) : (
            <div className="flex h-[396px] flex-col justify-between border border-rule p-8">
              <span className="text-[11px] uppercase tracking-[0.22em] text-ink-muted">
                Live Preview
              </span>
              <p className="font-serif text-3xl font-light leading-snug text-ink-muted">
                Hover over any product row to preview its interactive workflow, or select a row to
                view the full demonstration.
              </p>
              <span className="text-[11px] uppercase tracking-[0.2em] text-gold">
                08 Software Systems
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
