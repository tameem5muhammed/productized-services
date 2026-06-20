import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { cookies } from "next/headers";

async function isAuthed() {
  const jar = await cookies();
  return jar.get("admin_auth")?.value === process.env.ADMIN_SECRET;
}

export async function DELETE(_: Request, { params }: { params: Promise<{ sid: string }> }) {
  if (!await isAuthed()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { sid } = await params;
  await db.social.delete({ where: { id: sid } });
  return NextResponse.json({ ok: true });
}