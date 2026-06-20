import { Price } from "@/types";
import { cn } from "@/utils/cn";

const formatters: Record<string, Intl.NumberFormat> = {
  NGN: new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }),
  USD: new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }),
};

interface PriceBadgeProps {
  price: Price;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function PriceBadge({ price, size = "md", className }: PriceBadgeProps) {
  const formatted = formatters[price.currency].format(price.amount);
  return (
    <div className={cn("flex flex-col", className)}>
      <span className={cn("font-bold leading-none", {
        "text-lg": size === "sm",
        "text-2xl": size === "md",
        "text-4xl": size === "lg",
      })}>
        {formatted}
      </span>
      {price.note && (
        <span className="text-xs text-muted-foreground mt-1">{price.note}</span>
      )}
    </div>
  );
}