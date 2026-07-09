import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// route.ts — Route Handler. Бо Web Request/Response API дархостҳоро коркард мекунад.
// Метиодҳои GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS дастгирӣ мешаванд.
export async function GET(request: NextRequest) {
  const name = request.nextUrl.searchParams.get("name") ?? "дунё";
  return NextResponse.json({ message: `Салом, ${name}!`, method: "GET" });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  return NextResponse.json({ received: body, method: "POST" }, { status: 201 });
}
