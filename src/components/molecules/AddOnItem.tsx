import { AddOn } from "@/types";
import { PriceBadge } from "@/components/atoms";
import { cn } from "@/utils/cn";

interface AddOnItemProps {
  addOn: AddOn;
  selected?: boolean;
  onToggle?: (id: string) => void;
}

export function AddOnItem({ addOn, selected = false, onToggle }: AddOnItemProps) {
  return (
    <div
      onClick={() => onToggle?.(addOn.id)}
      className={cn(
        "flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all",
        selected
          ? "border-primary bg-primary/5"
          : "border-border hover:border-primary/50"
      )}
    >
      <div>
        <p className="text-sm font-medium">{addOn.label}</p>
        {addOn.description && (
          <p className="text-xs text-muted-foreground mt-0.5">{addOn.description}</p>
        )}
      </div>
      <PriceBadge price={addOn.price} size="sm" className="ml-4 shrink-0" />
    </div>
  );
}