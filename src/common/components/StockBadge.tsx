import { cn } from "@/shared/utils/cn";

// The stock label laid over a product photo (SSLCommerz asks for stock status
// on the image). The photo's box must be `relative`.
export function StockBadge({ label, inStock }: { label: string; inStock: boolean }) {
  return (
    <span
      className={cn(
        "pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-bold tracking-wide whitespace-nowrap uppercase",
        inStock ? "bg-tertiary text-tertiary-contrast" : "bg-inverse-deep/85 text-ink-inverse",
      )}
    >
      {label}
    </span>
  );
}
