import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // Wire this up to Resend, SendGrid, or any email API of your choice.
    // Example with Resend:
    //
    // await fetch("https://api.resend.com/emails", {
    //   method: "POST",
    //   headers: {
    //     Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({
    //     from: "Cinder & Steam <no-reply@cinderandsteam.com>",
    //     to: process.env.CONTACT_EMAIL_TO,
    //     subject: `New message from ${name}`,
    //     text: message,
    //     reply_to: email,
    //   }),
    // });

    console.log("Contact form submission:", { name, email, message });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}
