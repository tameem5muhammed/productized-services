import { Feature } from "@/types";
import { cn } from "@/utils/cn";
import { Check, X } from "lucide-react";

interface FeatureListProps {
  features: Feature[];
  showExcluded?: boolean;   // Toggle to hide features where included=false
  className?: string;
}

export function FeatureList({ features, showExcluded = true, className }: FeatureListProps) {
  const visible = showExcluded ? features : features.filter(f => f.included);

  return (
    <ul className={cn("space-y-2", className)}>
      {visible.map(feature => (
        <li key={feature.id} className={cn(
          "flex items-start gap-2 text-sm",
          !feature.included && "opacity-50"
        )}>
          {feature.included
            ? <Check size={15} className="text-green-500 mt-0.5 shrink-0" />
            : <X     size={15} className="text-muted-foreground mt-0.5 shrink-0" />
          }
          <span className={cn(feature.highlight && "font-medium text-foreground")}>
            {feature.label}
          </span>
        </li>
      ))}
    </ul>
  );
}