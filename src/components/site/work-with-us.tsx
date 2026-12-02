"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Handshake,
  Loader2,
  Send,
  X,
} from "lucide-react";
import { submitWebsiteForm } from "@/lib/forms/submit-form";
import { trackEvent } from "@/lib/analytics";

/**
 * Website-wide "Work With Us" floating button + enquiry popup.
 *
 * Two enquiry types — "Hire Us" (project enquiry) and "Partnership" — both
 * submitted through the existing /api/contact infrastructure (formType
 * becomes the email subject, so the two types are distinguishable in the
 * inbox). The popup opens only on click; nothing auto-opens.
 *
 * Positioning: right-edge tab stacked just below the existing "Free SEO
 * Audit" edge trigger (which owns the exact vertical middle on desktop) so
 * the two fixed controls never overlap.
 */

type EnquiryType = "Hire Us" | "Partnership";

const hireSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name"),
  companyName: z.string().trim().optional(),
  workEmail: z.string().trim().email("Enter a valid work email"),
  phone: z.string().trim().min(6, "Please enter a valid phone number"),
  serviceRequired: z.string().min(1, "Select the service you need"),
  projectBudget: z.string().optional(),
  projectDetails: z.string().trim().min(10, "Tell us a little about your project"),
});

const partnershipSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name"),
  organization: z.string().trim().min(2, "Please enter your company or organization"),
  workEmail: z.string().trim().email("Enter a valid work email"),
  phone: z.string().trim().optional(),
  partnershipType: z.string().min(1, "Select a partnership type"),
  websiteUrl: z
    .string()
    .trim()
    .optional()
    .or(z.literal(""))
    .refine((v) => !v || /^https?:\/\/.+\..+/.test(v), "Enter a valid URL (including https://)"),
  proposal: z.string().trim().min(10, "Tell us about your partnership proposal"),
});

type HireFormData = z.infer<typeof hireSchema>;
type PartnershipFormData = z.infer<typeof partnershipSchema>;

const SERVICE_OPTIONS = [
  "Website Development",
  "E-commerce Development",
  "SEO Services",
  "Digital Marketing",
  "Custom Software Development",
  "SaaS Development",
  "Other",
];

const BUDGET_OPTIONS = [
  "Under ₹25,000",
  "₹25,000–₹50,000",
  "₹50,000–₹1,00,000",
  "₹1,00,000+",
  "Not Decided",
];

const PARTNERSHIP_OPTIONS = [
  "Referral Partnership",
  "Agency Partnership",
  "Technology Partnership",
  "Strategic Business Partnership",
  "White-Label Partnership",
  "Other",
];

const inputCls =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition-all placeholder:text-slate-400 focus:border-brand-600 focus:ring-4 focus:ring-brand-600/10";
const labelCls = "mb-1.5 block text-sm font-medium text-slate-600";
const errorCls = "mt-1 text-xs font-medium text-rose-500";
const optionalCls = "font-normal text-slate-400";

function SelectField({
  id,
  label,
  options,
  register,
  error,
  placeholder,
  optional = false,
}: {
  id: string;
  label: string;
  options: string[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register: any;
  error?: string;
  placeholder: string;
  optional?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
        {optional && <span className={optionalCls}> (optional)</span>}
      </label>
      <select id={id} defaultValue="" {...register} className={inputCls}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error && <p className={errorCls}>{error}</p>}
    </div>
  );
}

/* ---------------------------------- Hire Us ---------------------------------- */

function HireUsForm() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<HireFormData>({ resolver: zodResolver(hireSchema) });

  async function onSubmit(data: HireFormData, event?: React.BaseSyntheticEvent) {
    setSubmitting(true);
    setSubmitError("");
    try {
      const form = event?.currentTarget as HTMLFormElement | undefined;
      const honeypot = form ? String(new window.FormData(form).get("websiteConfirm") ?? "") : "";
      await submitWebsiteForm(
        "Hire Us",
        {
          enquiryType: "Hire Us",
          fullName: data.fullName,
          companyName: data.companyName || "",
          workEmail: data.workEmail,
          phone: data.phone,
          serviceRequired: data.serviceRequired,
          projectBudget: data.projectBudget || "",
          projectDetails: data.projectDetails,
        },
        honeypot
      );
      setSent(true);
      trackEvent("work_with_us_submitted", { enquiryType: "Hire Us" });
      reset();
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "We could not send your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <div className="py-6 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-success/10 text-success">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-4 font-display text-xl font-bold text-ink">Project enquiry received</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
          Thanks for considering Webamazee. Our team will review your project details and follow up with next steps.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <input
        name="websiteConfirm"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px opacity-0"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="wwu-hire-fullName" className={labelCls}>
            Full Name <span className="text-rose-500">*</span>
          </label>
          <input id="wwu-hire-fullName" {...register("fullName")} placeholder="Your full name" className={inputCls} />
          {errors.fullName && <p className={errorCls}>{errors.fullName.message}</p>}
        </div>
        <div>
          <label htmlFor="wwu-hire-company" className={labelCls}>
            Business / Company Name <span className={optionalCls}>(optional)</span>
          </label>
          <input id="wwu-hire-company" {...register("companyName")} placeholder="Your company" className={inputCls} />
          {errors.companyName && <p className={errorCls}>{errors.companyName.message}</p>}
        </div>
        <div>
          <label htmlFor="wwu-hire-email" className={labelCls}>
            Work Email <span className="text-rose-500">*</span>
          </label>
          <input
            id="wwu-hire-email"
            type="email"
            {...register("workEmail")}
            placeholder="you@company.com"
            className={inputCls}
          />
          {errors.workEmail && <p className={errorCls}>{errors.workEmail.message}</p>}
        </div>
        <div>
          <label htmlFor="wwu-hire-phone" className={labelCls}>
            Phone Number <span className="text-rose-500">*</span>
          </label>
          <input
            id="wwu-hire-phone"
            type="tel"
            {...register("phone")}
            placeholder="+91 00000 00000"
            className={inputCls}
          />
          {errors.phone && <p className={errorCls}>{errors.phone.message}</p>}
        </div>

        <SelectField
          id="wwu-hire-service"
          label="Service Required"
          placeholder="Select a service"
          options={SERVICE_OPTIONS}
          register={register("serviceRequired")}
          error={errors.serviceRequired?.message}
        />

        <SelectField
          id="wwu-hire-budget"
          label="Project Budget"
          placeholder="Select a range"
          options={BUDGET_OPTIONS}
          register={register("projectBudget")}
          error={errors.projectBudget?.message}
          optional
        />

        <div className="sm:col-span-2">
          <label htmlFor="wwu-hire-details" className={labelCls}>
            Project Details <span className="text-rose-500">*</span>
          </label>
          <textarea
            id="wwu-hire-details"
            {...register("projectDetails")}
            placeholder="What are you building, and what does success look like?"
            rows={3}
            className={`${inputCls} resize-none`}
          />
          {errors.projectDetails && <p className={errorCls}>{errors.projectDetails.message}</p>}
        </div>
      </div>

      {submitError && (
        <p role="alert" className="rounded-xl bg-rose-50 px-3 py-2.5 text-sm font-medium text-rose-600">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="group flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient py-3.5 font-display text-sm font-semibold text-white shadow-glow transition-all hover:shadow-glow-lg disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send Project Enquiry
            <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </>
        )}
      </button>
      <p className="text-center text-xs text-slate-400">We&apos;ll follow up to discuss your project.</p>
    </form>
  );
}

/* -------------------------------- Partnership -------------------------------- */

function PartnershipForm() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PartnershipFormData>({ resolver: zodResolver(partnershipSchema) });

  async function onSubmit(data: PartnershipFormData, event?: React.BaseSyntheticEvent) {
    setSubmitting(true);
    setSubmitError("");
    try {
      const form = event?.currentTarget as HTMLFormElement | undefined;
      const honeypot = form ? String(new window.FormData(form).get("websiteConfirm") ?? "") : "";
      await submitWebsiteForm(
        "Partnership",
        {
          enquiryType: "Partnership",
          fullName: data.fullName,
          organization: data.organization,
          workEmail: data.workEmail,
          phone: data.phone || "",
          partnershipType: data.partnershipType,
          websiteUrl: data.websiteUrl || "",
          proposal: data.proposal,
        },
        honeypot
      );
      setSent(true);
      trackEvent("work_with_us_submitted", { enquiryType: "Partnership" });
      reset();
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "We could not send your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <div className="py-6 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-success/10 text-success">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-4 font-display text-xl font-bold text-ink">Partnership enquiry received</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
          Thank you for your interest in partnering with Webamazee. Our team will review your proposal and get back to
          you.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <input
        name="websiteConfirm"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px opacity-0"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="wwu-part-fullName" className={labelCls}>
            Full Name <span className="text-rose-500">*</span>
          </label>
          <input id="wwu-part-fullName" {...register("fullName")} placeholder="Your full name" className={inputCls} />
          {errors.fullName && <p className={errorCls}>{errors.fullName.message}</p>}
        </div>
        <div>
          <label htmlFor="wwu-part-org" className={labelCls}>
            Company / Organization <span className="text-rose-500">*</span>
          </label>
          <input
            id="wwu-part-org"
            {...register("organization")}
            placeholder="Your organization"
            className={inputCls}
          />
          {errors.organization && <p className={errorCls}>{errors.organization.message}</p>}
        </div>
        <div>
          <label htmlFor="wwu-part-email" className={labelCls}>
            Work Email <span className="text-rose-500">*</span>
          </label>
          <input
            id="wwu-part-email"
            type="email"
            {...register("workEmail")}
            placeholder="you@company.com"
            className={inputCls}
          />
          {errors.workEmail && <p className={errorCls}>{errors.workEmail.message}</p>}
        </div>
        <div>
          <label htmlFor="wwu-part-phone" className={labelCls}>
            Phone Number <span className={optionalCls}>(optional)</span>
          </label>
          <input
            id="wwu-part-phone"
            type="tel"
            {...register("phone")}
            placeholder="+91 00000 00000"
            className={inputCls}
          />
          {errors.phone && <p className={errorCls}>{errors.phone.message}</p>}
        </div>

        <SelectField
          id="wwu-part-type"
          label="Partnership Type"
          placeholder="Select a partnership type"
          options={PARTNERSHIP_OPTIONS}
          register={register("partnershipType")}
          error={errors.partnershipType?.message}
        />

        <div>
          <label htmlFor="wwu-part-url" className={labelCls}>
            Website / LinkedIn URL <span className={optionalCls}>(optional)</span>
          </label>
          <input
            id="wwu-part-url"
            type="url"
            {...register("websiteUrl")}
            placeholder="https://yourcompany.com"
            className={inputCls}
          />
          {errors.websiteUrl && <p className={errorCls}>{errors.websiteUrl.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="wwu-part-proposal" className={labelCls}>
            Tell Us About Your Partnership Proposal <span className="text-rose-500">*</span>
          </label>
          <textarea
            id="wwu-part-proposal"
            {...register("proposal")}
            placeholder="What kind of collaboration do you have in mind?"
            rows={3}
            className={`${inputCls} resize-none`}
          />
          {errors.proposal && <p className={errorCls}>{errors.proposal.message}</p>}
        </div>
      </div>

      {submitError && (
        <p role="alert" className="rounded-xl bg-rose-50 px-3 py-2.5 text-sm font-medium text-rose-600">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="group flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient py-3.5 font-display text-sm font-semibold text-white shadow-glow transition-all hover:shadow-glow-lg disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Submit Partnership Enquiry
            <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </>
        )}
      </button>
      <p className="text-center text-xs text-slate-400">We&apos;ll follow up to discuss your proposal.</p>
    </form>
  );
}

/* ------------------------------- Modal + button ------------------------------ */

export function WorkWithUs() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<EnquiryType | null>(null);
  const focusRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    setSelected(null);
    triggerRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    focusRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  function choose(type: EnquiryType) {
    setSelected(type);
    trackEvent("work_with_us_opened", { enquiryType: type });
  }

  return (
    <>
      {/* Floating right-edge tab — stacked below the existing Free SEO Audit
          edge trigger so the two fixed controls never overlap. Label is
          collapsed by default on desktop and reveals on hover (same pattern
          as the Free SEO Audit tab); always visible on mobile/touch. */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Work With Us — open the enquiry popup"
        aria-haspopup="dialog"
        title="Work With Us"
        className="group fixed right-0 top-[calc(50%+4rem)] z-[70] inline-flex items-center gap-0 overflow-hidden rounded-l-2xl border border-r-0 border-brand-400/40 bg-brand-gradient py-2.5 pl-2.5 pr-3 text-white shadow-glow-lg transition-all duration-300 hover:shadow-glow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:py-4 sm:pl-3 sm:pr-3"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-0 bg-white/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <Handshake className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
        <span className="ml-1.5 max-w-[10rem] overflow-hidden whitespace-nowrap font-display text-xs font-semibold leading-none transition-all duration-300 sm:ml-0 sm:max-w-0 sm:group-hover:ml-1.5 sm:group-hover:max-w-[10rem] sm:text-sm">
          Work With Us
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-900/60 p-3 backdrop-blur-md sm:p-6"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Let's Work Together"
          >
            <motion.div
              ref={focusRef}
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl"
            >
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white text-slate-500 shadow-soft transition-colors hover:text-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="rounded-3xl border border-line bg-white p-5 shadow-soft sm:p-7">
                <div className="pr-10">
                  <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-brand-700">Work With Us</p>
                  <h2 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-[1.7rem]">
                    Let&apos;s Work Together
                  </h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-slate-600">
                    Whether you need a digital solution or want to build a business partnership, we&apos;d love to hear
                    from you.
                  </p>
                </div>

                {/* Step 1: selection cards — both steps stay mounted while the
                    modal is open, so entered values survive switching. */}
                <div className={selected === null ? "mt-5 grid gap-3 sm:grid-cols-2" : "hidden"}>
                    <button
                      type="button"
                      onClick={() => choose("Hire Us")}
                      aria-label="Hire Us — start a project enquiry"
                      className="group rounded-2xl border border-line bg-white p-5 text-left transition-all duration-300 hover:border-brand-600 hover:shadow-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600"
                    >
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient-soft text-brand-700">
                        <Briefcase className="h-5 w-5" />
                      </span>
                      <span className="mt-3 block font-display text-base font-bold text-ink">Hire Us</span>
                      <span className="mt-1 block text-[13px] leading-relaxed text-slate-600">
                        Have a project in mind? Let&apos;s discuss how Webamazee can help your business grow.
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => choose("Partnership")}
                      aria-label="Partnership — start a partnership enquiry"
                      className="group rounded-2xl border border-line bg-white p-5 text-left transition-all duration-300 hover:border-brand-600 hover:shadow-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600"
                    >
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient-soft text-brand-700">
                        <Handshake className="h-5 w-5" />
                      </span>
                      <span className="mt-3 block font-display text-base font-bold text-ink">Partnership</span>
                      <span className="mt-1 block text-[13px] leading-relaxed text-slate-600">
                        Interested in collaborating with Webamazee? Let&apos;s explore opportunities together.
                      </span>
                    </button>
                  </div>

                {/* Step 2: forms — mounted for the whole modal session */}
                <div className={selected === null ? "hidden" : "mt-5"}>
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      className="mb-3 inline-flex items-center gap-1.5 rounded-lg px-1.5 py-1 text-[13px] font-semibold text-slate-500 transition-colors hover:text-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" /> Back to options
                    </button>

                    <div className={selected === "Hire Us" ? "" : "hidden"}>
                      <HireUsForm />
                    </div>
                    <div className={selected === "Partnership" ? "" : "hidden"}>
                      <PartnershipForm />
                    </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
