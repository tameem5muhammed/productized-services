import { getAllPackages, getAllCategories, getAllTiers } from "@/lib/packages";
import { HomeClient } from "./HomeClient";

export default async function HomePage() {
  const [packages, categories, tiers] = await Promise.all([
    getAllPackages(),
    getAllCategories(),
    getAllTiers(),
  ]);

  return <HomeClient packages={packages} categories={categories} tiers={tiers} />;
}