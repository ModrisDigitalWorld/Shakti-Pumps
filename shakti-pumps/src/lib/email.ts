import "server-only";
import { getSettings } from "@/lib/settings";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const label = (k: string) => k.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").replace(/^./, (c) => c.toUpperCase());
// Never put these in the email.
const SKIP = new Set(["id", "website", "honeypot", "hp", "consent", "createdAt", "status", "ip", "userAgent"]);
const isEmail = (s: unknown): s is string => typeof s === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());

/**
 * Emails the owner a copy of a contact / quote enquiry through Resend.
 * Never throws: if email fails, the enquiry is still saved and the visitor still sees "thank you".
 *
 * Env: RESEND_API_KEY (required), ENQUIRY_TO_EMAIL (owner; falls back to Admin → Site settings email),
 *      RESEND_FROM (default "Shakti Pumps <onboarding@resend.dev>" — use your own verified domain in production).
 */
export async function notifyOwner(fields: Record<string, unknown>, kind = "Enquiry"): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn("[email] RESEND_API_KEY is not set; owner email skipped.");
    return false;
  }
  try {
    const s = await getSettings();
    const to = (process.env.ENQUIRY_TO_EMAIL || s.email || "").split(",").map((x) => x.trim()).filter(Boolean);
    if (!to.length) {
      console.warn("[email] No owner email configured.");
      return false;
    }
    const rows = Object.entries(fields)
      .filter(([k, v]) => !SKIP.has(k) && v !== null && v !== undefined && String(v).trim() !== "")
      .map(([k, v]) => [label(k), Array.isArray(v) ? v.join(", ") : String(v)] as const);
    const name = String(fields.name ?? fields.fullName ?? "a visitor").slice(0, 80);
    const subject = `New ${kind.toLowerCase()} from ${name}`.replace(/[\r\n]+/g, " ");

    const html = `<div style="font-family:Arial,Helvetica,sans-serif;color:#0f172a;max-width:600px">
<h2 style="margin:0 0 12px">${esc(subject)}</h2>
<table style="border-collapse:collapse;width:100%">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="padding:8px 12px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:600;width:34%;vertical-align:top">${esc(k)}</td><td style="padding:8px 12px;border:1px solid #e2e8f0;white-space:pre-wrap">${esc(v)}</td></tr>`,
  )
  .join("\n")}
</table>
<p style="color:#64748b;font-size:12px;margin-top:16px">Sent from the ${esc(s.businessName)} website. Reply to this email to answer the customer.</p>
</div>`;
    const text = `${subject}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}`;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || `${s.businessName} <onboarding@resend.dev>`,
        to,
        subject,
        html,
        text,
        ...(isEmail(fields.email) ? { reply_to: fields.email.trim() } : {}),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error("[email] Resend rejected the message:", res.status, await res.text().catch(() => ""));
      return false;
    }
    return true;
  } catch (e) {
    console.error("[email] could not send owner notification", e);
    return false;
  }
}