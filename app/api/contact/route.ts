import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const payload = await req.json();
  const response = await fetch(new URL("/api/lead", req.url), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
