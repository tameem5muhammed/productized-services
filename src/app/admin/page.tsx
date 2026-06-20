import { getAllPackages, getAllTiers, getAllCategories } from "@/lib/packages";
import Link from "next/link";
import { PriceBadge, TierBadge } from "@/components/atoms";

export default async function AdminPackagesPage() {
  const packages = await getAllPackages();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Packages</h1>
        <Link
          href="/admin/packages/new"
          className="bg-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded-lg"
        >
          + New package
        </Link>
      </div>

      <div className="rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 border-b">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Title</th>
              <th className="text-left px-4 py-3 font-medium">Tier</th>
              <th className="text-left px-4 py-3 font-medium">Price</th>
              <th className="text-left px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {packages.map(pkg => (
              <tr key={pkg.id} className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-medium">{pkg.title}</td>
                <td className="px-4 py-3"><TierBadge tier={pkg.tier} /></td>
                <td className="px-4 py-3"><PriceBadge price={pkg.price} size="sm" /></td>
                <td className="px-4 py-3 text-muted-foreground">{pkg.category.label}</td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/admin/packages/${pkg.id}`}
                    className="text-xs border border-border rounded px-2 py-1 hover:bg-muted transition-colors"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}