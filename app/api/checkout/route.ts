import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  // In a real app, you'd validate, charge, create order, etc.
  const orderId = "ORD-" + Math.random().toString(36).slice(2, 10).toUpperCase();
  return NextResponse.json({ orderId }, { status: 200 });
}
