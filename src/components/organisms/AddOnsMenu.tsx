"use client";
import { useState } from "react";
import { AddOn, Price } from "@/types";
import { AddOnItem } from "@/components/molecules";
import { PriceBadge } from "@/components/atoms";
import { cn } from "@/utils/cn";

interface AddOnsMenuProps {
  addOns: AddOn[];
  className?: string;
}

function sumPrices(addOns: AddOn[], selectedIds: string[]): Price {
  const selected = addOns.filter(a => selectedIds.includes(a.id));
  const total = selected.reduce((sum, a) => sum + a.price.amount, 0);
  return { amount: total, currency: addOns[0]?.price.currency ?? "NGN" };
}

export function AddOnsMenu({ addOns, className }: AddOnsMenuProps) {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) =>
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  return (
    <div className={cn("rounded-xl border bg-card p-5", className)}>
      <h3 className="font-semibold text-sm mb-1">Add-ons</h3>
      <p className="text-xs text-muted-foreground mb-4">Customize your package with extras</p>

      <div className="space-y-2">
        {addOns.map(addOn => (
          <AddOnItem
            key={addOn.id}
            addOn={addOn}
            selected={selected.includes(addOn.id)}
            onToggle={toggle}
          />
        ))}
      </div>

      {selected.length > 0 && (
        <div className="mt-4 pt-4 border-t flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Add-ons total</span>
          <PriceBadge price={sumPrices(addOns, selected)} size="sm" />
        </div>
      )}
    </div>
  );
}