import { NextResponse } from "next/server";
import { normalizeContact, validateContact, type ContactResponse } from "@/lib/contact";
import { deliverContact } from "@/lib/contact-delivery";

function json(body: ContactResponse, status = 200) {
  return NextResponse.json(body, { status });
}

export async function POST(request: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = await request.json();
  } catch {
    return json({ ok: false, error: "bad_request" }, 400);
  }

  // Honeypot: real visitors never fill this hidden field.
  if (typeof raw.website === "string" && raw.website.length > 0) {
    return json({ ok: false, error: "bad_request" }, 400);
  }

  const payload = normalizeContact(raw);
  const errors = validateContact(payload);
  if (Object.keys(errors).length) return json({ ok: false, error: "validation", errors }, 422);

  const result = await deliverContact(payload);
  if (result === "delivered") return json({ ok: true, mode: "delivered" });

  if (result === "not_configured") {
    // Development: validated but intentionally not sent — the UI says so explicitly.
    if (process.env.NODE_ENV !== "production") return json({ ok: true, mode: "development" });
    return json({ ok: false, error: "not_configured" }, 503);
  }

  return json({ ok: false, error: "delivery_failed" }, 502);
}
