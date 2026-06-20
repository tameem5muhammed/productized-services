import { Tier } from "@/types";
import { cn } from "@/utils/cn";

interface TierBadgeProps {
  tier: Tier;
  className?: string;
}

export function TierBadge({ tier, className }: TierBadgeProps) {
  return (
    <span
      className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", className)}
      style={{ backgroundColor: tier.color ? `${tier.color}20` : undefined,
               color: tier.color ?? undefined,
               borderColor: tier.color ?? undefined,
               border: "1px solid" }}
    >
      {tier.label}
    </span>
  );
}