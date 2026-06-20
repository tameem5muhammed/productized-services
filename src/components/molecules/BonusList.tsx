import { Bonus } from "@/types";
import { cn } from "@/utils/cn";
import { Gift } from "lucide-react";

const fmt = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });

interface BonusListProps {
  bonuses: Bonus[];
  className?: string;
}

export function BonusList({ bonuses, className }: BonusListProps) {
  return (
    <ul className={cn("space-y-2", className)}>
      {bonuses.map(bonus => (
        <li key={bonus.id} className="flex items-start gap-2 text-sm">
          <Gift size={15} className="text-amber-500 mt-0.5 shrink-0" />
          <span>
            {bonus.label}
            {bonus.value && (
              <span className="ml-1.5 text-xs text-muted-foreground line-through">
                {fmt.format(bonus.value.amount)}
              </span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}