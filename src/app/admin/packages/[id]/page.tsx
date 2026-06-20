import { getAllTiers, getAllCategories } from "@/lib/packages";
import { PackageForm } from "@/components/organisms/PackageForm";
import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function EditPackagePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [tiers, categories, pkg] = await Promise.all([
    getAllTiers(),
    getAllCategories(),
    db.package.findUnique({
      where: { id },
      include: { tier: true, category: true },
    }),
  ]);

  if (!pkg) notFound();

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Edit package</h1>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Edit package</h1>
        <Link
          href={`/admin/packages/${pkg.id}/items`}
          className="text-sm border border-border rounded-lg px-3 py-1.5 hover:bg-muted transition-colors"
        >
          Edit features & bonuses →
        </Link>
      </div>
      <PackageForm
        tiers={tiers}
        categories={categories}
        packageId={pkg.id}
        initial={{
          title: pkg.title,
          subtitle: pkg.subtitle ?? undefined,
          description: pkg.description,
          slug: pkg.slug,
          isHighlighted: pkg.isHighlighted,
          price: {
            amount: pkg.priceAmount,
            currency: pkg.priceCurrency as "NGN" | "USD",
          },
          tier: {
            id: pkg.tier.id,
            label: pkg.tier.label,
            color: pkg.tier.color ?? undefined,
            order: pkg.tier.order,
          },
          category: {
            id: pkg.category.id,
            label: pkg.category.label,
            slug: pkg.category.slug,
          },
        }}
      />
    </div>
  );
}
