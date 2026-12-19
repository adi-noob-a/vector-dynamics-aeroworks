import { Resend } from "resend";
import { z } from "zod";
import { enquirySchema } from "@/lib/enquiry";

const FALLBACK_EMAIL = "contact@vdaeroworks.com";
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 1500;
const MAX_FILL_MS = 24 * 60 * 60 * 1000;
const MAX_BODY_BYTES = 16 * 1024;

// Best-effort, per-instance rate limit. For stronger guarantees use Vercel WAF rate limiting or a shared store.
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

function sanitizeHeaderValue(s: string) {
  return s.replace(/[\r\n\u0000-\u001f\u007f]+/g, " ").trim();
}

function getClientIp(req: Request) {
  return (
    req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

export async function POST(req: Request) {
  // 1. Cross-site and origin verification (reject missing or mismatched Origin/Referer).
  const fetchSite = req.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") {
    return json(403, { error: "Cross-site submissions are not accepted." });
  }

  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  const origin = req.headers.get("origin");
  const referer = req.headers.get("referer");
  const sourceHeader = origin || referer;

  if (!sourceHeader) {
    return json(403, { error: "Origin header is required." });
  }
  if (host) {
    try {
      if (new URL(sourceHeader).host !== host) {
        return json(403, { error: "Cross-site submissions are not accepted." });
      }
    } catch {
      return json(403, { error: "Invalid origin." });
    }
  }

  // 2. Content-Type and pre-parse body size cap.
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return json(415, { error: "Unsupported content type." });
  }

  const contentLength = req.headers.get("content-length");
  if (contentLength !== null) {
    const declaredBytes = Number(contentLength);
    if (Number.isFinite(declaredBytes) && declaredBytes > MAX_BODY_BYTES) {
      return json(413, { error: "Request body is too large." });
    }
  }

  let rawText: string;
  try {
    rawText = await req.text();
  } catch {
    return json(400, { error: "Invalid request body." });
  }
  if (new TextEncoder().encode(rawText).byteLength > MAX_BODY_BYTES) {
    return json(413, { error: "Request body is too large." });
  }

  let body: unknown;
  try {
    body = JSON.parse(rawText);
  } catch {
    return json(400, { error: "Invalid request body." });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return json(400, { error: "Invalid request body." });
  const raw = body as Record<string, unknown>;

  // 3. Field validation before consuming a rate-limit slot, so users fixing typos do not burn quota.
  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    return json(422, { error: "Please correct the highlighted fields.", fieldErrors: z.flattenError(parsed.error).fieldErrors });
  }
  const d = parsed.data;

  // 4. Spam signals: honeypot, then a soft time gate. A missing timestamp is tolerated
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

  // 5. Rate limit valid submissions.
  const ip = getClientIp(req);
  if (rateLimited(ip)) {
    return json(429, { error: "Too many submissions. Please wait a few minutes or email us directly.", fallbackEmail: FALLBACK_EMAIL });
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
  const safeEnquiryType = sanitizeHeaderValue(d.enquiryType);
  const safeCompany = sanitizeHeaderValue(d.company);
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
      subject: "Website enquiry: " + safeEnquiryType + " — " + safeCompany,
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
