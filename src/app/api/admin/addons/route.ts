import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { cookies } from "next/headers";

async function isAuthed() {
  const jar = await cookies();
  return jar.get("admin_auth")?.value === process.env.ADMIN_SECRET;
}

export async function POST(req: Request) {
  if (!await isAuthed()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  try {
    const addOn = await db.addOn.create({
      data: {
        label:         body.label,
        description:   body.description || null,
        priceAmount:   Number(body.priceAmount),
        priceCurrency: body.priceCurrency,
      },
    });
    return NextResponse.json({ addOn });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}