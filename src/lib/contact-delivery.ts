// Server-only module: imported exclusively by the /api/contact route handler.
import type { ContactPayload } from "./contact";

/**
 * Isolated delivery adapter. Today it supports a generic JSON webhook
 * (CONTACT_WEBHOOK_URL), which works with most automation tools. Swap this
 * function for an email provider later without touching the UI or route.
 */
export type DeliveryResult = "delivered" | "not_configured" | "failed";

export async function deliverContact(payload: ContactPayload): Promise<DeliveryResult> {
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return "not_configured";

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source: "aljazeer-studio-contact", submittedAt: new Date().toISOString(), ...payload }),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok ? "delivered" : "failed";
  } catch {
    return "failed";
  }
}
