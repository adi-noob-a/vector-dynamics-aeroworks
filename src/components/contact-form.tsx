"use client";

import { useEffect, useRef, useState } from "react";
import { enquiryTypes, productOptions, type EnquiryField } from "@/lib/enquiry";

const FALLBACK_EMAIL = "jhaadityakumar367@gmail.com";
const FIELD_ORDER: EnquiryField[] = ["name", "company", "email", "phone", "enquiryType", "product", "message"];
const FIELD_LABELS: Record<EnquiryField, string> = {
  name: "Name",
  company: "Company",
  email: "Email",
  phone: "Phone",
  enquiryType: "Enquiry type",
  product: "Product of interest",
  message: "Message",
};

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success" }
  | { kind: "error"; message: string; showEmail: boolean };

const inputCls =
  "mt-2 block w-full border border-white/15 bg-midnight px-4 py-3 text-silver placeholder:text-steel transition-colors focus:border-electric focus:outline-none aria-[invalid=true]:border-red-400";

export function ContactForm({
  defaultEnquiryType = "",
  defaultProduct = "",
}: {
  defaultEnquiryType?: string;
  defaultProduct?: string;
}) {
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Partial<Record<EnquiryField, string[]>>>({});

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setStatus({ kind: "sending" });
    setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, startedAt: startedAt.current }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        error?: string;
        fieldErrors?: Partial<Record<EnquiryField, string[]>>;
      };
      if (res.ok) {
        setStatus({ kind: "success" });
        form.reset();
        return;
      }
      const fieldErrors = json.fieldErrors ?? {};
      setErrors(fieldErrors);
      setStatus({
        kind: "error",
        message: json.error ?? "Something went wrong. Please email us directly.",
        showEmail: res.status !== 422,
      });
      // Move focus to the first invalid field, or to the error summary.
      const first = FIELD_ORDER.find((f) => fieldErrors[f]);
      requestAnimationFrame(() => {
        const el = first ? formRef.current?.querySelector<HTMLElement>("#f-" + first) : summaryRef.current;
        el?.focus();
      });
    } catch {
      setStatus({ kind: "error", message: "Network error. Please email us directly.", showEmail: true });
      requestAnimationFrame(() => summaryRef.current?.focus());
    }
  }

  if (status.kind === "success") {
    return (
      <div role="status" className="border border-electric/40 bg-electric/[0.07] p-10">
        <p className="eyebrow">Enquiry sent</p>
        <h2 className="display mt-4 text-3xl font-medium">Thank you. Your enquiry has been received.</h2>
        <p className="mt-4 text-muted">We will reply to the email address you provided.</p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className="mt-8 text-sm text-electric-soft underline underline-offset-4">
          Send another enquiry
        </button>
      </div>
    );
  }

  const field = (name: EnquiryField) => ({
    id: "f-" + name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? "e-" + name : undefined,
  });
  const err = (name: EnquiryField) =>
    errors[name] ? (
      <p id={"e-" + name} className="mt-2 text-sm text-red-200">{errors[name]![0]}</p>
    ) : null;
  const label = (name: EnquiryField, text: string, optional = false) => (
    <label htmlFor={"f-" + name} className="text-sm font-medium text-titanium">
      {text} {optional ? <span className="font-normal text-muted">(optional)</span> : <span aria-hidden="true" className="text-electric-soft">*</span>}
    </label>
  );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby="form-note">
      <div aria-live="assertive">
        {status.kind === "error" ? (
          <div
            ref={summaryRef}
            tabIndex={-1}
            role="alert"
            aria-labelledby="error-summary-title"
            className="border border-red-400/50 bg-red-400/[0.08] p-5 text-sm text-red-100 focus:outline-2 focus:outline-red-300"
          >
            <p id="error-summary-title" className="font-medium">{status.message}</p>
            {FIELD_ORDER.some((f) => errors[f]) ? (
              <ul className="mt-3 list-disc space-y-1 pl-5">
                {FIELD_ORDER.filter((f) => errors[f]).map((f) => (
                  <li key={f}>
                    <a href={"#f-" + f} className="underline underline-offset-4">
                      {FIELD_LABELS[f]}: {errors[f]![0]}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
            {status.showEmail ? (
              <p className="mt-2">
                Email: <a className="font-medium text-silver underline underline-offset-4" href={"mailto:" + FALLBACK_EMAIL + "?subject=Enquiry"}>{FALLBACK_EMAIL}</a>
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>{label("name", "Name")}<input {...field("name")} type="text" autoComplete="name" required maxLength={100} className={inputCls} />{err("name")}</div>
        <div>{label("company", "Company")}<input {...field("company")} type="text" autoComplete="organization" required maxLength={150} className={inputCls} />{err("company")}</div>
        <div>{label("email", "Email")}<input {...field("email")} type="email" autoComplete="email" required maxLength={200} className={inputCls} />{err("email")}</div>
        <div>{label("phone", "Phone", true)}<input {...field("phone")} type="tel" autoComplete="tel" maxLength={30} className={inputCls} />{err("phone")}</div>
        <div>
          {label("enquiryType", "Enquiry type")}
          <select {...field("enquiryType")} required defaultValue={defaultEnquiryType} className={inputCls}>
            <option value="" disabled>Select an enquiry type</option>
            {enquiryTypes.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          {err("enquiryType")}
        </div>
        <div>
          {label("product", "Product of interest")}
          <select {...field("product")} required defaultValue={defaultProduct} className={inputCls}>
            <option value="" disabled>Select a product</option>
            {productOptions.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          {err("product")}
        </div>
      </div>
      <div>
        {label("message", "Message")}
        <textarea {...field("message")} required rows={6} maxLength={5000} placeholder="Your platform, the thrust class or control requirement, and your timeline." className={inputCls} />
        {err("message")}
      </div>

      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>


      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="text-xs leading-relaxed text-muted">
          Fields marked * are required. See our <a href="/privacy" className="underline underline-offset-4 hover:text-silver">privacy policy</a>.
        </p>
        <button type="submit" disabled={status.kind === "sending"} className="inline-flex items-center justify-center rounded bg-blue-deep px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-blue disabled:opacity-60">
          {status.kind === "sending" ? "Sending..." : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
