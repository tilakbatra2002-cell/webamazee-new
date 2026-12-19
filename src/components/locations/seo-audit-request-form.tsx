"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

type RequiredField = "name" | "websiteUrl" | "phone" | "businessAndLocation";
type FieldErrors = Partial<Record<RequiredField, string>>;

const fieldClass =
  "mt-2 block w-full min-w-0 rounded-xl border border-slate-200 bg-[#f8fafc] px-4 text-[14px] text-[#0b1528] outline-none transition-colors placeholder:text-slate-400 focus:border-[#0f6dff] focus:ring-4 focus:ring-[#0f6dff]/10";
const labelClass = "block text-[13px] font-bold text-[#0b1528]";

/**
 * Inline free-SEO-audit request form for the Zirakpur SEO page.
 *
 * Posts to the shared /api/contact endpoint (same honeypot + rate limiting as
 * the other site forms) and only reports success when the server confirms the
 * message was accepted.
 */
export function SeoAuditRequestForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const submittingRef = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const fields = {
      name: value("name"),
      websiteUrl: value("websiteUrl"),
      phone: value("phone"),
      businessAndLocation: value("businessAndLocation"),
      consent: data.get("consent") === "on" ? "yes" : "",
    };

    const nextErrors: FieldErrors = {};
    if (!fields.name) nextErrors.name = "Please enter your name.";
    if (!fields.websiteUrl || !fields.websiteUrl.includes(".")) {
      nextErrors.websiteUrl = "Please enter your website URL.";
    }
    if (!fields.phone) nextErrors.phone = "Please enter a phone or WhatsApp number.";
    if (!fields.businessAndLocation) {
      nextErrors.businessAndLocation = "Please tell us what your business sells and where.";
    }

    setErrors(nextErrors);
    setErrorMessage("");
    setStatus("idle");
    const firstError = Object.keys(nextErrors)[0] as RequiredField | undefined;
    if (firstError) {
      (form.elements.namedItem(firstError) as HTMLElement | null)?.focus();
      return;
    }
    if (fields.consent !== "yes") {
      setStatus("error");
      setErrorMessage("Please tick the consent box so we know we can reply.");
      return;
    }

    submittingRef.current = true;
    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "Free SEO Audit Request",
          fields,
          pageUrl: window.location.href,
          referrer: document.referrer,
          websiteConfirm: value("websiteConfirm"),
        }),
      });
      const result = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        error?: string;
      };
      if (!response.ok || result.success !== true) {
        throw new Error(
          result.error || "We could not send your request. Please try again or WhatsApp us.",
        );
      }
      form.reset();
      setStatus("success");
      trackEvent("seo_audit_lead_submitted", { form_type: "seo_audit_request" });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "We could not send your request. Please try again.";
      setErrorMessage(message);
      setStatus("error");
      trackEvent("seo_audit_failed", { form_type: "seo_audit_request" });
    } finally {
      submittingRef.current = false;
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="relative">
      <input
        type="text"
        name="websiteConfirm"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px opacity-0"
      />
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_24px_60px_-46px_rgba(11,21,40,.5)] sm:p-6">
        <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
          <div>
            <label htmlFor="audit-name" className={labelClass}>
              Your name <span aria-hidden="true" className="text-[#0f6dff]">*</span>
            </label>
            <input
              id="audit-name"
              name="name"
              required
              maxLength={200}
              autoComplete="name"
              placeholder="Your full name"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "audit-name-error" : undefined}
              className={`${fieldClass} h-12`}
            />
            {errors.name && (
              <p id="audit-name-error" className="mt-1.5 text-[12px] text-rose-700">
                {errors.name}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="audit-phone" className={labelClass}>
              Phone / WhatsApp <span aria-hidden="true" className="text-[#0f6dff]">*</span>
            </label>
            <input
              id="audit-phone"
              name="phone"
              type="tel"
              required
              maxLength={100}
              autoComplete="tel"
              placeholder="Your phone or WhatsApp number"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "audit-phone-error" : undefined}
              className={`${fieldClass} h-12`}
            />
            {errors.phone && (
              <p id="audit-phone-error" className="mt-1.5 text-[12px] text-rose-700">
                {errors.phone}
              </p>
            )}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="audit-website" className={labelClass}>
              Website URL <span aria-hidden="true" className="text-[#0f6dff]">*</span>
            </label>
            <input
              id="audit-website"
              name="websiteUrl"
              type="text"
              required
              maxLength={300}
              autoComplete="url"
              inputMode="url"
              placeholder="https://yourwebsite.com"
              aria-invalid={!!errors.websiteUrl}
              aria-describedby={errors.websiteUrl ? "audit-website-error" : undefined}
              className={`${fieldClass} h-12`}
            />
            {errors.websiteUrl && (
              <p id="audit-website-error" className="mt-1.5 text-[12px] text-rose-700">
                {errors.websiteUrl}
              </p>
            )}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="audit-about" className={labelClass}>
              What does your business sell, and which location do you target?{" "}
              <span aria-hidden="true" className="text-[#0f6dff]">*</span>
            </label>
            <textarea
              id="audit-about"
              name="businessAndLocation"
              required
              maxLength={5000}
              rows={3}
              placeholder="e.g. We run a dental clinic in Zirakpur and want more local patients."
              aria-invalid={!!errors.businessAndLocation}
              aria-describedby={errors.businessAndLocation ? "audit-about-error" : undefined}
              className={`${fieldClass} resize-y py-3 leading-relaxed`}
            />
            {errors.businessAndLocation && (
              <p id="audit-about-error" className="mt-1.5 text-[12px] text-rose-700">
                {errors.businessAndLocation}
              </p>
            )}
          </div>
        </div>
        <label
          htmlFor="audit-consent"
          className="mt-5 flex items-start gap-2.5 text-[12.5px] leading-relaxed text-slate-600"
        >
          <input
            id="audit-consent"
            name="consent"
            type="checkbox"
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-[#0f6dff] focus:ring-[#0f6dff]/30"
          />
          <span>
            I agree that Webamazee may contact me about this request, as described in the{" "}
            <Link href="/privacy-policy" className="font-semibold text-brand-700 hover:underline">
              privacy policy
            </Link>
            .
          </span>
        </label>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#0f6dff] px-7 text-[15px] font-semibold text-white shadow-[0_10px_26px_-6px_rgba(15,109,255,0.4)] transition-colors hover:bg-[#0b57d0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f6dff] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Sending…
              </>
            ) : (
              <>
                Request My Free SEO Audit <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
          <p className="text-[12px] text-slate-500">
            <span aria-hidden="true" className="text-[#0f6dff]">*</span> Required fields
          </p>
        </div>
        {status === "success" && (
          <p role="status" className="mt-4 text-[14px] font-medium text-emerald-700">
            Thank you — your request has been sent. We will review your website and get
            back to you shortly.
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="mt-4 text-[14px] font-medium text-rose-700">
            {errorMessage}
          </p>
        )}
      </div>
    </form>
  );
}
