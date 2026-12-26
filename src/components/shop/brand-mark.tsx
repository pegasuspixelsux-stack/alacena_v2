import { ShoppingBag } from "lucide-react";

/** The white logo (bag and store name) on promotional boxes; `large` matches the top nav. Not for product cards. */
export function BrandMark({ name, large = false, className = "" }: { name: string; large?: boolean; className?: string }) {
  return (
    <span aria-hidden className={`flex items-center font-extrabold tracking-tight text-card ${large ? "gap-2 text-2xl" : "gap-1 text-xs"} ${className}`}>
      <ShoppingBag size={large ? 26 : 14} strokeWidth={2.5} />
      {name}
    </span>
  );
}
