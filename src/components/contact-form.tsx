"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { enquiryTypes, productOptions, type EnquiryField } from "@/lib/enquiry";
import { company } from "@/lib/site";
import { engagementSteps } from "./engagement-path";

const FALLBACK_EMAIL = company.email;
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
  "mt-2 block min-h-12 w-full rounded-none border border-control-border-dark bg-midnight px-4 py-3 text-base text-titanium-light placeholder:text-ice transition-colors duration-150 hover:border-white/60 focus:border-blue-bright focus:outline-2 focus:outline-offset-2 focus:outline-blue-bright aria-[invalid=true]:border-[#F87171]";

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
      // Focus the error summary so the banner stays visible and is announced;
      // users jump to individual fields via the links inside the summary.
      requestAnimationFrame(() => {
        const el = summaryRef.current;
        el?.focus({ preventScroll: true });
        el?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    } catch {
      setStatus({ kind: "error", message: "Network error. Please email us directly.", showEmail: true });
      requestAnimationFrame(() => {
        const el = summaryRef.current;
        el?.focus({ preventScroll: true });
        el?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }
  }

  if (status.kind === "success") {
    return (
      <div role="status" className="bg-navy-2 p-5 sm:p-10">
        <div className="relative border-t border-white/[0.16] pt-6">
          <span className="absolute -top-px left-0 h-px w-16 bg-blue-bright" aria-hidden="true" />
          <p className="dossier-label text-blue-bright">§ · Enquiry received</p>
          <h2 className="type-h2 mt-4 text-titanium-light">
            Thank you. Your enquiry has been received.
          </h2>
          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-titanium">
            We will review your technical requirement and reply to the email address you provided.
          </p>

          <div className="mt-8 border-t border-white/[0.12] pt-6">
            <p className="dossier-label text-ice">What happens next</p>
            <ol className="mt-5 grid gap-5 sm:grid-cols-3">
              {engagementSteps.map((s) => (
                <li key={s.index} className="border-t border-white/[0.12] pt-4">
                  <span className="mono-index text-blue-bright">{s.index}</span>
                  <p className="mt-2 text-sm font-medium text-titanium-light">{s.title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ice">{s.meta}</p>
                </li>
              ))}
            </ol>
          </div>

          <button
            type="button"
            onClick={() => setStatus({ kind: "idle" })}
            className="mt-8 inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-titanium-light underline decoration-white/30 underline-offset-4 transition-colors hover:text-blue-bright"
          >
            Send another enquiry
          </button>
        </div>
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
      <p id={"e-" + name} className="mt-2 text-sm text-[#FECACA]">
        <span aria-hidden="true" className="mr-1.5 font-mono font-bold">!</span>
        {errors[name]![0]}
      </p>
    ) : null;

  const label = (name: EnquiryField, text: string, optional = false) => (
    <label htmlFor={"f-" + name} className="block text-[0.875rem] font-medium text-titanium">
      {text}{" "}
      {optional ? (
        <span className="ml-1 font-mono text-[0.6875rem] tracking-[0.10em] text-ice uppercase">
          (optional)
        </span>
      ) : (
        <span aria-hidden="true" className="text-blue-bright">*</span>
      )}
    </label>
  );

  return (
    <div className="bg-navy-2">
      {/* Top Dossier Rule inside form panel */}
      <div className="flex items-center justify-between border-t border-b border-white/[0.12] px-5 py-3 sm:px-10">
        <span className="dossier-label text-blue-bright">Enquiry form · 01</span>
        <span className="dossier-label hidden text-ice sm:inline">B2B Technical Enquiry</span>
      </div>

      <form
        ref={formRef}
        onSubmit={onSubmit}
        noValidate
        className="space-y-8 p-5 sm:p-10"
        aria-describedby="form-note"
      >
        <div aria-live="assertive">
          {status.kind === "error" ? (
            <div
              ref={summaryRef}
              tabIndex={-1}
              role="alert"
              aria-labelledby="error-summary-title"
              className="scroll-mt-24 border border-[#F87171]/60 bg-[#F87171]/10 p-5 text-sm text-[#FECACA] focus:outline-2 focus:outline-[#FECACA]"
            >
              <p id="error-summary-title" className="font-medium text-white">
                {status.message}
              </p>
              {FIELD_ORDER.some((f) => errors[f]) ? (
                <ul className="mt-3 list-disc space-y-1 pl-5">
                  {FIELD_ORDER.filter((f) => errors[f]).map((f) => (
                    <li key={f}>
                      <a href={"#f-" + f} className="underline underline-offset-4 hover:text-white">
                        {FIELD_LABELS[f]}: {errors[f]![0]}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
              {status.showEmail ? (
                <p className="mt-3">
                  Email:{" "}
                  <a
                    className="font-medium text-white underline underline-offset-4"
                    href={"mailto:" + FALLBACK_EMAIL + "?subject=Enquiry"}
                  >
                    {FALLBACK_EMAIL}
                  </a>
                </p>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* Step 01: Contact details */}
        <fieldset className="space-y-5">
          <legend className="dossier-label flex w-full items-center gap-3 border-b border-white/[0.10] pb-2.5 text-ice">
            <span className="text-blue-bright">01</span>
            <span>Contact details</span>
          </legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              {label("name", "Name")}
              <input {...field("name")} type="text" autoComplete="name" required maxLength={100} className={inputCls} />
              {err("name")}
            </div>
            <div>
              {label("company", "Company")}
              <input
                {...field("company")}
                type="text"
                autoComplete="organization"
                required
                maxLength={150}
                className={inputCls}
              />
              {err("company")}
            </div>
            <div>
              {label("email", "Email")}
              <input {...field("email")} type="email" autoComplete="email" required maxLength={200} className={inputCls} />
              {err("email")}
            </div>
            <div>
              {label("phone", "Phone", true)}
              <input {...field("phone")} type="tel" autoComplete="tel" maxLength={30} className={inputCls} />
              {err("phone")}
            </div>
          </div>
        </fieldset>

        {/* Step 02: Programme & scope */}
        <fieldset className="space-y-5">
          <legend className="dossier-label flex w-full items-center gap-3 border-b border-white/[0.10] pb-2.5 text-ice">
            <span className="text-blue-bright">02</span>
            <span>Programme &amp; scope</span>
          </legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              {label("enquiryType", "Enquiry type")}
              <select {...field("enquiryType")} required defaultValue={defaultEnquiryType} className={inputCls}>
                <option value="" disabled>
                  Select an enquiry type
                </option>
                {enquiryTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              {err("enquiryType")}
            </div>
            <div>
              {label("product", "Product of interest")}
              <select {...field("product")} required defaultValue={defaultProduct} className={inputCls}>
                <option value="" disabled>
                  Select a product
                </option>
                {productOptions.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              {err("product")}
            </div>
          </div>
        </fieldset>

        {/* Step 03: Technical requirement */}
        <fieldset className="space-y-5">
          <legend className="dossier-label flex w-full items-center gap-3 border-b border-white/[0.10] pb-2.5 text-ice">
            <span className="text-blue-bright">03</span>
            <span>Technical requirement</span>
          </legend>
          <div>
            {label("message", "Message")}
            <textarea
              {...field("message")}
              required
              rows={6}
              maxLength={5000}
              placeholder="Your platform, the thrust class or control requirement, and your timeline."
              className={inputCls}
            />
            {err("message")}
          </div>
        </fieldset>

        {/* Honeypot: hidden from people and assistive tech */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="f-website">Website</label>
          <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="flex flex-col gap-4 border-t border-white/[0.10] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p id="form-note" className="text-[0.8125rem] leading-relaxed text-ice">
            Fields marked * are required. See our{" "}
            <Link href="/privacy" className="inline-flex min-h-11 items-center text-titanium-light underline decoration-white/30 underline-offset-4 hover:text-blue-bright">
              privacy policy
            </Link>
            .
          </p>
          <button
            type="submit"
            disabled={status.kind === "sending"}
            aria-disabled={status.kind === "sending"}
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[2px] bg-blue-deep px-8 text-[0.9375rem] font-medium text-white transition-colors duration-200 hover:bg-blue-press active:bg-blue-press disabled:cursor-not-allowed disabled:opacity-55 sm:min-h-12 sm:w-auto"
          >
            <span>{status.kind === "sending" ? "Sending…" : "Send enquiry"}</span>
            {status.kind === "sending" ? null : <span aria-hidden="true" className="font-mono">→</span>}
          </button>
        </div>
      </form>
    </div>
  );
}
