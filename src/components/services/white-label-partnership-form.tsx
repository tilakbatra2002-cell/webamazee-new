"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { submitWebsiteForm } from "@/lib/forms/submit-form";
import { whiteLabelClientCounts, whiteLabelServiceOptions } from "@/lib/white-label-seo";

type FieldName =
  | "fullName"
  | "agencyName"
  | "workEmail"
  | "agencyWebsite"
  | "servicesRequired"
  | "projectDetails";

type FieldErrors = Partial<Record<FieldName, string>>;

const fieldClass =
  "mt-2 block w-full min-w-0 rounded-xl border border-slate-200 bg-[#f8fafc] px-4 text-[14px] text-[#0b1528] outline-none transition-colors placeholder:text-slate-400 focus:border-[#0f6dff] focus:ring-4 focus:ring-[#0f6dff]/10";
const labelClass = "block text-[13px] font-bold text-[#0b1528]";

function isWebsite(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 300 || /\s/.test(trimmed)) return false;
  const withProtocol = /^[a-z][a-z0-9+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(withProtocol);
    return (
      (url.protocol === "http:" || url.protocol === "https:") &&
      url.hostname.includes(".") &&
      !url.hostname.startsWith(".")
    );
  } catch {
    return false;
  }
}

export function WhiteLabelPartnershipForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const submittingRef = useRef(false);
  const statusRef = useRef<HTMLParagraphElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const services = data
      .getAll("servicesRequired")
      .map((item) => String(item).trim())
      .filter((item) => whiteLabelServiceOptions.includes(item));
    const fields = {
      "Name": value("fullName"),
      "Agency or business name": value("agencyName"),
      "Work email": value("workEmail"),
      "Website": value("agencyWebsite"),
      "Number of clients": value("clientCount"),
      "Services required": services.join(", "),
      "Project details": value("projectDetails"),
    };
    const nextErrors: FieldErrors = {};
    if (fields["Name"].length < 2) nextErrors.fullName = "Please enter your name.";
    if (fields["Agency or business name"].length < 2) {
      nextErrors.agencyName = "Please enter your agency or business name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields["Work email"])) {
      nextErrors.workEmail = "Please enter a valid work email.";
    }
    if (!isWebsite(fields["Website"])) {
      nextErrors.agencyWebsite = "Please enter a valid website, such as youragency.com.";
    }
    if (!services.length) nextErrors.servicesRequired = "Please select at least one service.";
    if (fields["Project details"].length < 20) {
      nextErrors.projectDetails = "Please add a short brief of at least a sentence.";
    }

    setErrors(nextErrors);
    setErrorMessage("");
    if (Object.keys(nextErrors).length) {
      setStatus("idle");
      const firstError = Object.keys(nextErrors)[0] as FieldName;
      const target =
        firstError === "servicesRequired"
          ? form.querySelector<HTMLElement>('input[name="servicesRequired"]')
          : (form.elements.namedItem(firstError) as HTMLElement | null);
      target?.focus();
      return;
    }

    submittingRef.current = true;
    setStatus("submitting");
    try {
      await submitWebsiteForm("White Label SEO Partnership", fields, value("websiteConfirm"));
      form.reset();
      setStatus("success");
      window.setTimeout(() => statusRef.current?.focus(), 0);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "We could not send your enquiry. Please try again."
      );
      setStatus("error");
    } finally {
      submittingRef.current = false;
    }
  }

  if (status === "success") {
    return (
      <p
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-[15px] leading-relaxed text-emerald-900 outline-none"
      >
        Thank you. Your partnership enquiry has been sent. We will use it to discuss scope. It does not create an account or start a free trial.
      </p>
    );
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
      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <div>
          <label htmlFor="wl-name" className={labelClass}>
            Name <span className="text-[#0f6dff]">*</span>
          </label>
          <input
            id="wl-name"
            name="fullName"
            autoComplete="name"
            maxLength={200}
            placeholder="Your name"
            aria-invalid={errors.fullName ? true : undefined}
            aria-describedby={errors.fullName ? "wl-name-error" : undefined}
            className={`${fieldClass} h-12`}
          />
          {errors.fullName && (
            <p id="wl-name-error" className="mt-1.5 text-[12px] text-rose-700">
              {errors.fullName}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="wl-agency" className={labelClass}>
            Agency or business name <span className="text-[#0f6dff]">*</span>
          </label>
          <input
            id="wl-agency"
            name="agencyName"
            autoComplete="organization"
            maxLength={200}
            placeholder="Agency or business name"
            aria-invalid={errors.agencyName ? true : undefined}
            aria-describedby={errors.agencyName ? "wl-agency-error" : undefined}
            className={`${fieldClass} h-12`}
          />
          {errors.agencyName && (
            <p id="wl-agency-error" className="mt-1.5 text-[12px] text-rose-700">
              {errors.agencyName}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="wl-email" className={labelClass}>
            Work email <span className="text-[#0f6dff]">*</span>
          </label>
          <input
            id="wl-email"
            name="workEmail"
            type="email"
            autoComplete="email"
            maxLength={254}
            placeholder="you@agency.com"
            aria-invalid={errors.workEmail ? true : undefined}
            aria-describedby={errors.workEmail ? "wl-email-error" : undefined}
            className={`${fieldClass} h-12`}
          />
          {errors.workEmail && (
            <p id="wl-email-error" className="mt-1.5 text-[12px] text-rose-700">
              {errors.workEmail}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="wl-website" className={labelClass}>
            Website <span className="text-[#0f6dff]">*</span>
          </label>
          <input
            id="wl-website"
            name="agencyWebsite"
            type="url"
            inputMode="url"
            autoComplete="url"
            maxLength={300}
            placeholder="https://youragency.com"
            aria-invalid={errors.agencyWebsite ? true : undefined}
            aria-describedby={errors.agencyWebsite ? "wl-website-error" : undefined}
            className={`${fieldClass} h-12`}
          />
          {errors.agencyWebsite && (
            <p id="wl-website-error" className="mt-1.5 text-[12px] text-rose-700">
              {errors.agencyWebsite}
            </p>
          )}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="wl-clients" className={labelClass}>
            Number of clients <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <select id="wl-clients" name="clientCount" defaultValue="" className={`${fieldClass} h-12`}>
            <option value="">Select if useful</option>
            {whiteLabelClientCounts.map((count) => (
              <option key={count} value={count}>
                {count}
              </option>
            ))}
          </select>
        </div>
        <fieldset className="sm:col-span-2" aria-describedby={errors.servicesRequired ? "wl-services-error" : undefined}>
          <legend className={labelClass}>
            Services required <span className="text-[#0f6dff]">*</span>
          </legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {whiteLabelServiceOptions.map((service) => (
              <label
                key={service}
                className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-[#f8fafc] px-3 text-[14px] font-semibold text-[#0b1528] has-[:focus-visible]:border-[#0f6dff]"
              >
                <input
                  type="checkbox"
                  name="servicesRequired"
                  value={service}
                  className="h-4 w-4 accent-[#0f6dff]"
                />
                {service}
              </label>
            ))}
          </div>
          {errors.servicesRequired && (
            <p id="wl-services-error" className="mt-1.5 text-[12px] text-rose-700">
              {errors.servicesRequired}
            </p>
          )}
        </fieldset>
        <div className="sm:col-span-2">
          <label htmlFor="wl-details" className={labelClass}>
            Project details <span className="text-[#0f6dff]">*</span>
          </label>
          <textarea
            id="wl-details"
            name="projectDetails"
            rows={5}
            maxLength={5000}
            placeholder="The clients or sites involved, the SEO support you need, and how you want to present the work."
            aria-invalid={errors.projectDetails ? true : undefined}
            aria-describedby={errors.projectDetails ? "wl-details-error" : undefined}
            className={`${fieldClass} resize-y py-3 leading-relaxed`}
          />
          {errors.projectDetails && (
            <p id="wl-details-error" className="mt-1.5 text-[12px] text-rose-700">
              {errors.projectDetails}
            </p>
          )}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#0f6dff] px-6 font-display text-[14px] font-bold text-white transition-colors hover:bg-[#0b57d0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f6dff] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Discuss a Partnership
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </>
          )}
        </button>
        <p className="text-[12px] text-slate-500">
          <span className="text-[#0f6dff]">*</span> Required fields
        </p>
      </div>
      {status === "error" && (
        <p role="alert" className="mt-4 text-[14px] font-medium text-rose-700">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
