import { getAllTiers, getAllCategories } from "@/lib/packages";
import { PackageForm } from "@/components/organisms/PackageForm";

export default async function NewPackagePage() {
  const [tiers, categories] = await Promise.all([getAllTiers(), getAllCategories()]);

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">New package</h1>
      <PackageForm tiers={tiers} categories={categories} />
    </div>
  );
}