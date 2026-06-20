import { cn } from "@/utils/cn";

interface HighlightBadgeProps {
  label?: string;
  className?: string;
}

export function HighlightBadge({ label = "Most Popular", className }: HighlightBadgeProps) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold",
      "bg-amber-500 text-white shadow-md",
      className
    )}>
      ⭐ {label}
    </span>
  );
}