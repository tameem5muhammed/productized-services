import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { cookies } from "next/headers";

async function isAuthed() {
  const jar = await cookies();
  return jar.get("admin_auth")?.value === process.env.ADMIN_SECRET;
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!await isAuthed()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body   = await req.json();

  try {
    const pkg = await db.package.update({
      where: { id },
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

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!await isAuthed()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  try {
    await db.package.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}