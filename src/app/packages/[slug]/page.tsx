import { notFound } from "next/navigation";
import { getPackageBySlug, getGlobalAddOns } from "@/lib/packages";
import { PackageDetailClient } from "./PackageDetailClient";

export default async function PackagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const [pkg, addOns] = await Promise.all([
    getPackageBySlug(slug),
    getGlobalAddOns(),
  ]);

  if (!pkg) notFound();

  return <PackageDetailClient pkg={pkg} globalAddOns={addOns} />;
}