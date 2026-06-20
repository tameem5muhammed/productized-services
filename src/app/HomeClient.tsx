"use client";
import { Package, Category, Tier } from "@/types";
import { PackageGrid } from "@/components/organisms";
import { FilterBar } from "@/components/templates/FilterBar";
import { ThemeSwitcher } from "@/components/organisms/ThemeSwitcher";
import { useFilter } from "@/hooks/useFilter";

interface Props {
  packages: Package[];
  categories: Category[];
  tiers: Tier[];
}

export function HomeClient({ packages, categories, tiers }: Props) {
  const { filter, setFilter, filtered } = useFilter(packages);

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-1">Our Services</h1>
        <p className="text-muted-foreground">Browse and find the right package for your needs</p>
      </div>

      <div className="mb-4">
        <ThemeSwitcher />
      </div>

      <div className="mb-6">
        <FilterBar categories={categories} tiers={tiers} filter={filter} onChange={setFilter} />
      </div>

      <PackageGrid packages={filtered} />
    </main>
  );
}