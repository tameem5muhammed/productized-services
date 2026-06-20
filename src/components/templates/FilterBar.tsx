"use client";
import { Category, FilterState, Tier } from "@/types";
import { cn } from "@/utils/cn";

interface FilterBarProps {
  categories: Category[];
  tiers: Tier[];
  filter: FilterState;
  onChange: (f: FilterState) => void;
}

export function FilterBar({ categories, tiers, filter, onChange }: FilterBarProps) {
  const topLevel = categories.filter(c => !c.parentId);

  return (
    <div className="flex flex-wrap gap-3 items-center">
      {/* Search */}
      <input
        type="search"
        placeholder="Search packages…"
        value={filter.search ?? ""}
        onChange={e => onChange({ ...filter, search: e.target.value })}
        className="border border-border rounded-lg px-3 py-1.5 text-sm bg-background focus:outline-none focus:ring-1 focus:ring-primary"
      />

      {/* Category filter */}
      <div className="flex gap-1.5 flex-wrap">
        <button
          onClick={() => onChange({ ...filter, categoryId: undefined })}
          className={cn("px-3 py-1 rounded-full text-xs font-medium border transition-colors",
            !filter.categoryId ? "bg-primary text-primary-foreground border-primary" : "border-border hover:bg-muted"
          )}
        >All</button>
        {topLevel.map(cat => (
          <button
            key={cat.id}
            onClick={() => onChange({ ...filter, categoryId: cat.id })}
            className={cn("px-3 py-1 rounded-full text-xs font-medium border transition-colors",
              filter.categoryId === cat.id ? "bg-primary text-primary-foreground border-primary" : "border-border hover:bg-muted"
            )}
          >{cat.label}</button>
        ))}
      </div>

      {/* Tier filter */}
      <div className="flex gap-1.5 flex-wrap">
        {tiers.map(tier => (
          <button
            key={tier.id}
            onClick={() => onChange({ ...filter, tierId: filter.tierId === tier.id ? undefined : tier.id })}
            className={cn("px-3 py-1 rounded-full text-xs font-medium border transition-colors",
              filter.tierId === tier.id ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-muted"
            )}
            style={filter.tierId === tier.id ? { borderColor: tier.color, color: tier.color } : {}}
          >{tier.label}</button>
        ))}
      </div>
    </div>
  );
}