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
  const bonus = await db.bonus.create({
    data: { label: body.label, valueAmount: body.valueAmount ?? null,
            valueCurrency: body.valueCurrency ?? null, packageId: id },
  });
  return NextResponse.json({ bonus });
}