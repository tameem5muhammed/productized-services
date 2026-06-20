import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  const jar = await cookies();
  jar.delete("admin_auth");
  return NextResponse.redirect(
    new URL("/admin/login", process.env.NEXT_PUBLIC_URL ?? "http://localhost:3000")
  );
}

export async function GET() {
  const jar = await cookies();
  jar.delete("admin_auth");
  return NextResponse.redirect(
    new URL("/admin/login", process.env.NEXT_PUBLIC_URL ?? "http://localhost:3000")
  );
}