"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/shop/product-card";
import type { Product } from "@/lib/types";

/** A titled row of product cards (two columns on phones, six on wide screens). Hidden when empty. */
export function ProductSection({ id, title, products }: { id: string; title: string; products: Product[] }) {
  if (!products.length) return null;
  return (
    <section aria-labelledby={id} className="pt-6 md:pt-10">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 id={id} className="text-lg font-bold md:text-2xl">{title}</h2>
        <Link href="/productos" aria-label={`Ver todos los productos (desde ${title})`} className="press flex min-h-11 shrink-0 items-center gap-1 text-sm font-semibold text-brand hover:underline">
          Ver todos
          <ChevronRight size={16} aria-hidden />
        </Link>
      </div>
      <ul data-testid={id} className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-6">
        {products.map((product) => (
          <li key={product.id} className="grid min-w-0">
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
