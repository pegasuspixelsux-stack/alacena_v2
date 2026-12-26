"use client";

import { Menu } from "lucide-react";
import { motion } from "motion/react";
import { DropdownMenu } from "@astryxdesign/core/DropdownMenu";
import { container } from "@/components/shop/screen";
import { categories } from "@/lib/mock-data";
import type { CategoryChoice } from "@/lib/search";

export const categoryTabs: { id: CategoryChoice; label: string }[] = [{ id: "todo", label: "Todo" }, ...categories, { id: "ofertas", label: "Ofertas" }];

/** The category bar under the header on every storefront page. `null` underlines nothing. */
export function CategoryNav({ value, onSelect }: { value: CategoryChoice | null; onSelect: (next: CategoryChoice) => void }) {
  return (
    <>
      <div className={`${container} flex items-center gap-2`}>
        <DropdownMenu
          button={{ label: "Categorías", icon: <Menu size={20} />, className: "shrink-0 rounded-lg bg-brand text-card hover:bg-brand-hover" }}
          hasChevron={false}
          items={categoryTabs.map((item) => ({ label: item.label, onClick: () => onSelect(item.id) }))}
        />
        <div role="group" aria-label="Categorías" className="no-scrollbar flex min-w-0 flex-1 justify-center-safe gap-4 overflow-x-auto sm:gap-6">
          {categoryTabs.map((item) => {
            const isSelected = value === item.id;
            return (
              <button key={item.id} type="button" aria-pressed={isSelected} onClick={() => onSelect(item.id)} className={`press hover-lift relative min-h-12 shrink-0 text-sm font-semibold whitespace-nowrap md:text-base ${isSelected ? "text-ink" : "text-quiet"}`}>
                {item.label}
                {isSelected && <motion.span aria-hidden layoutId="category" className="absolute inset-x-0 bottom-1 h-0.5 rounded-lg bg-brand" transition={{ type: "spring", duration: 0.4, bounce: 0.15 }} />}
              </button>
            );
          })}
        </div>
      </div>
      <div className="border-t border-line" />
    </>
  );
}
