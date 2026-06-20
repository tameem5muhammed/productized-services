import { db } from "@/lib/db";
import { AddOnsClient } from "./AddOnsClient";

export default async function AddOnsPage() {
  const addOns = await db.addOn.findMany({ orderBy: { label: "asc" } });
  return <AddOnsClient initial={addOns} />;
}