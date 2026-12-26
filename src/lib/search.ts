"use client";

/** The header search box and the product grids share this query. Not persisted. */
import { useSyncExternalStore } from "react";
import type { CategoryId } from "@/lib/types";

let query = "";
const listeners = new Set<() => void>();

export function setSearch(value: string) {
  query = value;
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export function useSearch() {
  return useSyncExternalStore(subscribe, () => query, () => "");
}

/** The category picked in the bar, kept when moving from a product page to the catalog. */
export type CategoryChoice = CategoryId | "todo" | "ofertas";
let category: CategoryChoice = "todo";

export function setCategoryChoice(value: CategoryChoice) {
  category = value;
  listeners.forEach((listener) => listener());
}

export function useCategoryChoice() {
  return useSyncExternalStore(subscribe, () => category, () => "todo" as CategoryChoice);
}

export const matches = (name: string, term: string) =>
  name.toLocaleLowerCase("es").includes(term.trim().toLocaleLowerCase("es"));
