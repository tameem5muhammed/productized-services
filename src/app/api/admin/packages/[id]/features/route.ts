import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { cookies } from "next/headers";

async function isAuthed() {
  const jar = await cookies();
  return jar.get("admin_auth")?.value === process.env.ADMIN_SECRET;
}

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!await isAuthed()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const body = await req.json();
  const feature = await db.feature.create({
    data: { label: body.label, included: body.included ?? true,
            highlight: body.highlight ?? false, order: body.order ?? 0, packageId: id },
  });
  return NextResponse.json({ feature });
}