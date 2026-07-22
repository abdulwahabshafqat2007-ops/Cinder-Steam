import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { orderId, name, items, total } = await req.json();

    if (!orderId || !items?.length) {
      return NextResponse.json({ error: "Invalid order" }, { status: 400 });
    }

    // TODO: send to a kitchen-display system, Slack channel, or database.
    console.log("New order:", { orderId, name, items, total });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Order log error:", err);
    return NextResponse.json({ error: "Failed to record order" }, { status: 500 });
  }
}