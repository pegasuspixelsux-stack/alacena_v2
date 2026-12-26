"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Apple, BadgePercent, Beef, Candy, Carrot, ChevronLeft, ChevronRight, Croissant, Ham, LayoutGrid, Milk, Package, Refrigerator, Salad, SprayCan } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { BrandMark } from "@/components/shop/brand-mark";
import { categoryTabs } from "@/components/shop/category-nav";
import { FinanceBanner } from "@/components/shop/finance-banner";
import { Hero } from "@/components/shop/hero";
import { ProductSection } from "@/components/shop/product-section";
import { PromoPair, Reasons } from "@/components/shop/promo-mosaic";
import { ProductGrid } from "@/components/shop/product-card";
import { container, Empty } from "@/components/shop/screen";
import { Shell } from "@/components/shop/shell";
import { Reveal } from "@/components/ui/reveal";
import { matches, useSearch } from "@/lib/search";
import { useStore } from "@/lib/store";
import type { CategoryId } from "@/lib/types";

const icons = {
  todo: LayoutGrid,
  frutas: Apple,
  verduras: Carrot,
  lacteos: Milk,
  panaderia: Croissant,
  carniceria: Beef,
  "quesos-fiambres": Ham,
  comidas: Salad,
  almacen: Package,
  golosinas: Candy,
  limpieza: SprayCan,
  electro: Refrigerator,
  ofertas: BadgePercent,
};


// Offers are per product line, not per product. `photoOf` borrows one product photo to illustrate the line.
const lineOffers = [
  { title: "Ofertas en Frutas", text: "De temporada", photoOf: "3", select: "frutas" as const },
  { title: "Ofertas en Carnicería", text: "Para la plancha", photoOf: "4", select: "carniceria" as const },
  { title: "Ofertas en Almacén", text: "Café y despensa", photoOf: "2", select: "almacen" as const },
  { title: "Ofertas en Verduras", text: "Frescas de la huerta", photoOf: "6", select: "verduras" as const },
  { title: "Todas las ofertas", text: "Lo que está en oferta hoy", photoOf: "5", select: "ofertas" as const },
  { title: "Mayorista", text: "Precios por volumen", photoOf: "10", select: null },
];

export default function HomePage() {
  const { products, storeName } = useStore();
  const query = useSearch();
  const [category, setCategory] = useState<CategoryId | "todo" | "ofertas">("todo");

  const results = useRef<HTMLElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  // One press moves most of a screenful, so the last visible button stays in sight.
  function slide(direction: 1 | -1) {
    const row = scroller.current;
    if (!row) return;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    row.scrollBy({ left: direction * row.clientWidth * 0.8, behavior });
  }
  // Hero and offers stay on screen while filtering, so bring the results into view after a pick.
  function pick(next: typeof category) {
    setCategory(next);
    if (next === "todo") return;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    requestAnimationFrame(() => results.current?.scrollIntoView({ behavior, block: "start" }));
  }

  const term = query.trim();
  const isFiltering = term !== "" || category !== "todo";
  const visible = products.filter(
    (p) =>
      p.isAvailable &&
      (category === "todo" || (category === "ofertas" ? p.tags.includes("oferta") : p.categoryId === category)) &&
      (!term || matches(p.name, term)),
  );
  // A product shows once on the home page: each section takes what the ones above left.
  const available = products.filter((p) => p.isAvailable);
  const weekly = available.filter((p) => p.tags.includes("oferta")).slice(0, 6);
  const others = available.filter((p) => !weekly.includes(p));
  const take = (...ids: CategoryId[]) => others.filter((p) => ids.includes(p.categoryId)).slice(0, 6);
  const dairy = take("lacteos", "panaderia");
  const deli = take("carniceria", "quesos-fiambres", "comidas");
  const more = others.filter((p) => !dairy.includes(p) && !deli.includes(p));

  return (
    <Shell active="inicio" category={category} onCategory={pick}>
      <h1 className="sr-only">{storeName}</h1>
      <section aria-labelledby="tienda" className={`${container} pt-4 md:pt-6`}>
        <Hero storeName={storeName} photo={(id) => products.find((p) => p.id === id)?.image} onSelect={pick} />
      </section>

      <div className={container}>
        <Reveal>
        <section aria-label="Ofertas por línea" className="pt-4 md:pt-6">
          <ul data-testid="offer-grid" className="no-scrollbar flex snap-x gap-3 overflow-x-auto lg:grid lg:grid-cols-6 lg:gap-4">
            {lineOffers.map((line) => {
              const photo = products.find((p) => p.id === line.photoOf)?.image;
              const box = "press hover-lift relative block aspect-[3/4] w-full overflow-hidden rounded-lg bg-sand text-left";
            const body = (
              <>
                {photo && <Image src={photo} alt="" fill sizes="(min-width: 64rem) 16vw, 10rem" className="object-cover" />}
                <span aria-hidden className="absolute inset-0 bg-linear-to-t from-stripe/70 via-stripe/20 via-35% to-transparent" />
                <span aria-hidden className="absolute inset-x-0 top-0 h-14 bg-linear-to-b from-stripe/60 to-transparent" />
                <BrandMark name={storeName} className="absolute top-2 left-2" />
                <span className="absolute inset-x-0 bottom-0 block p-3 text-card">
                  <span className="block text-sm leading-tight font-bold">{line.title}</span>
                  <span className="mt-1 block text-xs">{line.text}</span>
                </span>
              </>
            );
            return (
                <li key={line.title} className="w-40 shrink-0 snap-start lg:w-auto">
                  {line.select ? (
                    <button type="button" onClick={() => pick(line.select)} className={box}>{body}</button>
                  ) : (
                    <Link href="/registro" className={box}>{body}</Link>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
        </Reveal>

        <Reveal><Reasons storeName={storeName} /></Reveal>

        <Reveal><ProductSection id="weekly-offers" title="Ofertas de la semana" products={weekly} /></Reveal>

        <Reveal>
        <section aria-label="Explorar categorías" className="pt-6 md:pt-10">
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Categorías anteriores" onClick={() => slide(-1)} className="press mt-7 grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-card shadow-card">
              <ChevronLeft size={20} />
            </button>
            {/* pt-7 on each item leaves room for the top half of its icon (size-14). */}
            <div ref={scroller} className="no-scrollbar min-w-0 flex-1 snap-x overflow-x-auto pb-1">
              <ul data-testid="category-boxes" className="flex gap-3 md:gap-4">
            {categoryTabs.map((item) => {
              const Icon = icons[item.id];
              const isSelected = category === item.id;
              return (
                <li key={item.id} className="w-28 shrink-0 snap-start pt-7 md:w-36">
                  <button type="button" aria-pressed={isSelected} onClick={() => pick(item.id)} className={`press hover-lift relative flex h-24 w-full items-end justify-center rounded-lg px-2 pb-4 text-sm font-semibold shadow-card ${isSelected ? "on-dark bg-brand text-card" : "bg-card text-ink"}`}>
                    <span aria-hidden className={`absolute top-0 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-lg cat-${item.id} bg-(--cat) text-card`}>
                      <Icon size={28} />
                    </span>
                    {item.label}
                  </button>
                </li>
              );
            })}
              </ul>
            </div>
            <button type="button" aria-label="Más categorías" onClick={() => slide(1)} className="press mt-7 grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-card shadow-card">
              <ChevronRight size={20} />
            </button>
          </div>
        </section>
        </Reveal>

        <Reveal><ProductSection id="lacteos-panaderia" title="Lácteos y panadería" products={dairy} /></Reveal>

        <Reveal><FinanceBanner storeName={storeName} /></Reveal>

        <Reveal><ProductSection id="carnes-comidas" title="Carnes, fiambres y comidas" products={deli} /></Reveal>

        <AnimatePresence initial={false}>
        {isFiltering && (
          <motion.section key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} ref={results} aria-labelledby="resultados" className="scroll-mt-4 pt-6 md:pt-10">
            <div className="mb-3 flex items-baseline justify-between">
              <h2 id="resultados" className="text-lg font-bold md:text-2xl">Resultados</h2>
              <Link href="/productos" className="text-sm font-semibold text-brand">Ver Todo</Link>
            </div>
            {visible.length ? <ProductGrid products={visible} /> : <Empty title="No encontramos productos con esa búsqueda." />}
          </motion.section>
        )}
        </AnimatePresence>

        <Reveal><PromoPair storeName={storeName} /></Reveal>

        <Reveal><ProductSection id="mas" title="Más para tu despensa" products={more} /></Reveal>


      </div>
    </Shell>
  );
}
