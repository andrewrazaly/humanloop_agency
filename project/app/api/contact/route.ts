import { NextResponse } from "next/server";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

/**
 * Emails an enquiry through Resend (https://resend.com).
 *
 * RESEND_API_KEY  required. Without it this returns 503 and the form offers
 *                 the visitor an email link instead. It never pretends to send.
 * CONTACT_FROM    an address on a domain verified in Resend,
 *                 e.g. "Humanloop website <website@humanloop.com.au>"
 * CONTACT_TO      where enquiries go. Defaults to hello@humanloop.com.au
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  if (!body || typeof body !== "object") return NextResponse.json({ error: "invalid" }, { status: 400 });

  const text = (key: string, max: number) => (typeof body[key] === "string" ? (body[key] as string).trim().slice(0, max) : "");
  // One line only, so nothing typed in the form can add email headers.
  const line = (key: string, max: number) => text(key, max).replace(/[\r\n]+/g, " ");

  const name = line("name", 100);
  const email = line("email", 200);
  const phone = line("phone", 40);
  const message = text("message", 5000);
  const chosen = line("service", 60);
  const service = services.some((s) => s.formLabel === chosen) ? chosen : "Not sure yet";

  if (text("hl_ref", 10) || !name || !message || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  if (!key || !from) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_FROM is not set, so this enquiry was not emailed.");
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [process.env.CONTACT_TO || site.email],
        reply_to: email,
        subject: `Website enquiry: ${name}`,
        text: [`Name: ${name}`, `Email: ${email}`, `Phone: ${phone || "not given"}`, `About: ${service}`, "", message].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Contact form: Resend refused the email.", res.status);
      return NextResponse.json({ error: "send_failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("Contact form: could not reach Resend.", err instanceof Error ? err.name : "unknown");
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
