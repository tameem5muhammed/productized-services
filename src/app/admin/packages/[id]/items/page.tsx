import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { ItemsClient } from "./ItemsClient";

export default async function PackageItemsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const pkg = await db.package.findUnique({
    where: { id },
    include: {
      features: { orderBy: { order: "asc" } },
      useCases: { orderBy: { order: "asc" } },
      bonuses:  true,
      socials:  true,
    },
  });

  if (!pkg) notFound();
  return <ItemsClient pkg={pkg} />;
}