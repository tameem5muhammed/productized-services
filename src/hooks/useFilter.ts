"use client";
import { useState, useMemo } from "react";
import { Package, FilterState } from "@/types";

export function useFilter(packages: Package[]) {
  const [filter, setFilter] = useState<FilterState>({});

  const filtered = useMemo(() => {
    return packages.filter(pkg => {
      if (filter.categoryId && pkg.category.id !== filter.categoryId &&
          pkg.category.parentId !== filter.categoryId) return false;
      if (filter.tierId && pkg.tier.id !== filter.tierId) return false;
      if (filter.search) {
        const q = filter.search.toLowerCase();
        if (!pkg.title.toLowerCase().includes(q) &&
            !pkg.description.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [packages, filter]);

  return { filter, setFilter, filtered };
}