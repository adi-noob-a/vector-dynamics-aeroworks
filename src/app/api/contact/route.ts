import { Resend } from "resend";
import { z } from "zod";
import { enquirySchema } from "@/lib/enquiry";

const FALLBACK_EMAIL = "jhaadityakumar367@gmail.com";
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 1500;
const MAX_FILL_MS = 24 * 60 * 60 * 1000;

// Best-effort, per-instance rate limit. For stronger guarantees use a shared store (e.g. Upstash Redis).
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  const limited = recent.length >= MAX_PER_WINDOW;
  if (!limited) recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  }
  return limited;
}

function json(status: number, body: Record<string, unknown>) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return json(403, { error: "Cross-site submissions are not accepted." });
    } catch {
      return json(403, { error: "Invalid origin." });
    }
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return json(429, { error: "Too many submissions. Please wait a few minutes or email us directly.", fallbackEmail: FALLBACK_EMAIL });
  }

  if (!req.headers.get("content-type")?.includes("application/json")) {
    return json(415, { error: "Unsupported content type." });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json(400, { error: "Invalid request body." });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return json(400, { error: "Invalid request body." });
  const raw = body as Record<string, unknown>;

  // 1. Field validation first, so real users always get actionable feedback.
  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    return json(422, { error: "Please correct the highlighted fields.", fieldErrors: z.flattenError(parsed.error).fieldErrors });
  }
  const d = parsed.data;

  // 2. Spam signals: honeypot, then a soft time gate. A missing timestamp is tolerated
  //    (e.g. scripts blocked); only implausibly fast or stale submissions are rejected.
  if (typeof raw.website === "string" && raw.website.trim() !== "") {
    return json(400, { error: "Submission rejected." });
  }
  const startedAt = Number(raw.startedAt);
  if (Number.isFinite(startedAt) && startedAt > 0) {
    const elapsed = Date.now() - startedAt;
    if (elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) {
      return json(400, { error: "Submission rejected. Please wait a moment and try again, or email us directly.", fallbackEmail: FALLBACK_EMAIL });
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return json(503, {
      error: "Enquiry service not yet configured — please email us directly at " + FALLBACK_EMAIL + ".",
      fallbackEmail: FALLBACK_EMAIL,
    });
  }

  const to = process.env.CONTACT_TO_EMAIL || FALLBACK_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Vector Dynamics Aeroworks <onboarding@resend.dev>";
  const rows: [string, string][] = [
    ["Name", d.name],
    ["Company", d.company],
    ["Email", d.email],
    ["Phone", d.phone || "-"],
    ["Enquiry type", d.enquiryType],
    ["Product of interest", d.product],
  ];
  const text = rows.map(([k, v]) => k + ": " + v).join("\n") + "\n\nMessage:\n" + d.message;
  const html =
    "<h2>New website enquiry</h2><table>" +
    rows.map(([k, v]) => "<tr><td><strong>" + esc(k) + "</strong></td><td>" + esc(v) + "</td></tr>").join("") +
    "</table><p><strong>Message</strong></p><p style=\"white-space:pre-wrap\">" + esc(d.message) + "</p>";

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: d.email,
      subject: "Website enquiry: " + d.enquiryType + " — " + d.company,
      text,
      html,
    });
    if (error) {
      console.error("Resend error", error);
      return json(502, { error: "We could not send your enquiry. Please email us directly.", fallbackEmail: FALLBACK_EMAIL });
    }
  } catch (e) {
    console.error("Resend exception", e);
    return json(502, { error: "We could not send your enquiry. Please email us directly.", fallbackEmail: FALLBACK_EMAIL });
  }

  return json(200, { ok: true });
}
