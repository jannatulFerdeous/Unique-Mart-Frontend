// The "Out of Stock" label laid over a product photo (SSLCommerz asks for
// stock status on the image). The photo's box must be \`relative\`.
export function SoldOutBadge({ label }: { label: string }) {
  return (
    <span className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-inverse-deep/85 px-3 py-1 text-xs font-bold tracking-wide whitespace-nowrap text-ink-inverse uppercase">
      {label}
    </span>
  );
}
