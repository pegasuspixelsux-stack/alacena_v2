"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ProductGrid } from "@/components/shop/product-card";
import { container, Empty } from "@/components/shop/screen";
import { Shell } from "@/components/shop/shell";
import { useAuth } from "@/lib/auth-context";
import { unitPrice } from "@/lib/pricing";
import { matches, setCategoryChoice, setSearch, useCategoryChoice, useSearch } from "@/lib/search";
import { useStore } from "@/lib/store";

const sorts = [
  { id: "destacados", label: "Destacados" },
  { id: "menor", label: "Precio: menor a mayor" },
  { id: "mayor", label: "Precio: mayor a menor" },
  { id: "nombre", label: "Nombre (A a Z)" },
] as const;

const empty = { min: "", max: "", offers: false, fresh: false, sort: "destacados" as (typeof sorts)[number]["id"] };
const field = "h-11 w-full min-w-0 rounded-lg border border-line bg-card px-3 text-sm text-ink";

export function Catalog() {
  const { products } = useStore();
  const { discount } = useAuth();
  const query = useSearch();
  const category = useCategoryChoice();
  const [filters, setFilters] = useState(empty);
  const [isOpen, setOpen] = useState(false);
  const set = (patch: Partial<typeof empty>) => setFilters((current) => ({ ...current, ...patch }));

  const price = (p: (typeof products)[number]) => unitPrice(p, discount);
  const visible = products
    .filter(
      (p) =>
        p.isAvailable &&
        (category === "todo" || (category === "ofertas" ? p.tags.includes("oferta") : p.categoryId === category)) &&
        (matches(p.name, query) || matches(p.description, query)) &&
        (filters.min === "" || price(p) >= Number(filters.min)) &&
        (filters.max === "" || price(p) <= Number(filters.max)) &&
        (!filters.offers || p.tags.includes("oferta")) &&
        (!filters.fresh || p.tags.includes("nuevo")),
    )
    .sort((a, b) =>
      filters.sort === "menor" ? price(a) - price(b) : filters.sort === "mayor" ? price(b) - price(a) : filters.sort === "nombre" ? a.name.localeCompare(b.name, "es") : 0,
    );
  const active = [filters.min !== "", filters.max !== "", filters.offers, filters.fresh].filter(Boolean).length;

  return (
    <Shell active="productos">
      <div className={container}>
        <h1 className="sr-only">Productos</h1>

        <div className="flex items-center justify-between gap-3 pt-3">
          <button type="button" aria-expanded={isOpen} aria-controls="filtros" onClick={() => setOpen(!isOpen)} className="press inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-card px-4 text-sm font-semibold">
            <SlidersHorizontal size={18} />
            Búsqueda avanzada{active > 0 ? ` (${active})` : ""}
          </button>
          <p className="text-sm text-quiet" role="status">{visible.length} productos</p>
        </div>

        <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div key="filtros" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }} id="filtros" className="mt-3 grid grid-cols-2 gap-3 rounded-lg border border-line bg-card p-4 shadow-card md:grid-cols-4">
            <label className="text-xs font-semibold">
              Precio mínimo
              <input type="number" inputMode="numeric" min={0} value={filters.min} onChange={(e) => set({ min: e.target.value })} className={`${field} mt-1`} />
            </label>
            <label className="text-xs font-semibold">
              Precio máximo
              <input type="number" inputMode="numeric" min={0} value={filters.max} onChange={(e) => set({ max: e.target.value })} className={`${field} mt-1`} />
            </label>
            <label className="col-span-2 text-xs font-semibold md:col-span-1">
              Ordenar por
              <select value={filters.sort} onChange={(e) => set({ sort: e.target.value as typeof empty.sort })} className={`${field} mt-1`}>
                {sorts.map((s) => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </label>
            <div className="col-span-2 flex flex-wrap items-center gap-x-5 text-sm md:col-span-1">
              <label className="flex min-h-11 items-center gap-2">
                <input type="checkbox" checked={filters.offers} onChange={(e) => set({ offers: e.target.checked })} />
                Solo ofertas
              </label>
              <label className="flex min-h-11 items-center gap-2">
                <input type="checkbox" checked={filters.fresh} onChange={(e) => set({ fresh: e.target.checked })} />
                Solo nuevos
              </label>
              <button type="button" onClick={() => { setFilters(empty); setCategoryChoice("todo"); setSearch(""); }} className="press min-h-11 font-semibold text-brand">
                Limpiar
              </button>
            </div>
          </motion.div>
        )}
        </AnimatePresence>

        <div className="pt-4 md:pt-6">
          {visible.length ? <ProductGrid products={visible} /> : <Empty title="No hay productos con ese filtro." />}
        </div>
      </div>
    </Shell>
  );
}
