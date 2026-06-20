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
  const social = await db.social.create({
    data: {
      platform:  body.platform,
      handle:    body.handle,
      url:       body.url,
      packageId: id,
    },
  });
  return NextResponse.json({ social });
}