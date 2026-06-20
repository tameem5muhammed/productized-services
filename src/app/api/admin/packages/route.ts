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
    const pkg = await db.package.create({
      data: {
        title:         body.title,
        subtitle:      body.subtitle || null,
        description:   body.description,
        slug:          body.slug,
        priceAmount:   Number(body.priceAmount),
        priceCurrency: body.priceCurrency,
        isHighlighted: body.isHighlighted ?? false,
        tierId:        body.tierId,
        categoryId:    body.categoryId,
      },
    });
    return NextResponse.json({ package: pkg });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}