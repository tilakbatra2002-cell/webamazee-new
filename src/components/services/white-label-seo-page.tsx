import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  FileSearch,
  Link2,
  MapPin,
  PenLine,
  Search,
  Settings2,
  ShoppingBag,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { WhiteLabelSeoEnquiryForm } from "@/components/services/white-label-seo-enquiry-form";
import {
  container,
  eyebrow,
  heading,
  lead,
  primary,
  secondary,
  secondaryOnDark,
  sectionMuted,
  sectionWhite,
} from "@/components/services/seo/seo-theme";
import {
  WHITE_LABEL_FAQS,
  WHITE_LABEL_PRIMARY_CTA,
  WHITE_LABEL_SECONDARY_CTA,
  whiteLabelAudiences,
  whiteLabelBenefits,
  whiteLabelIncluded,
  whiteLabelLimits,
  whiteLabelModel,
  whiteLabelOfferings,
  whiteLabelReasons,
  whiteLabelRelatedLinks,
  whiteLabelSteps,
} from "@/lib/white-label-seo";

const offeringIcons: Record<string, LucideIcon> = {
  "Technical SEO": Settings2,
  "On-page SEO": FileSearch,
  "Keyword research": Search,
  "Content optimisation": PenLine,
  "Link building": Link2,
  "Local SEO": MapPin,
  "E-commerce SEO": ShoppingBag,
  "SEO audits": BadgeCheck,
};

const ctaClass = `${primary} font-display`;
const secondaryClass = `${secondary} font-display`;

export function WhiteLabelSeoPage() {
  return (
    <div className="min-h-screen bg-white pt-16 text-[#0b1528] selection:bg-[#0f6dff]/15 selection:text-[#0b57d0] sm:pt-20">
      <div id="main-content" className="overflow-x-clip">
        <section className="border-b border-slate-200/80 bg-[#f4f8ff] py-10 sm:py-14">
          <div className={`${container} grid items-start gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14`}>
            <div>
              <Breadcrumb
                align="start"
                crumbs={[
                  { label: "Services", href: "/services" },
                  { label: "White Label SEO" },
                ]}
              />
              <p className={`${eyebrow} mt-6`}>White label SEO services</p>
              <h1 className="mt-3 max-w-3xl font-display text-[2.15rem] font-bold leading-[1.08] tracking-[-0.035em] text-[#0b1528] sm:text-[3.15rem] lg:text-[3.55rem]">
                White Label SEO Services
              </h1>
              <p className="mt-4 max-w-2xl font-display text-[1.35rem] font-bold leading-tight tracking-[-0.03em] text-[#0f6dff] sm:text-[1.7rem]">
                That help you deliver more SEO under your brand.
              </p>
              <p className="mt-5 max-w-2xl text-[16px] leading-[1.7] text-slate-600 sm:text-[17px]">
                Webamazee carries out the SEO. You deliver it to your clients under your own brand. Use this service when your agency, consultancy or marketing company needs technical, on-page, local, content or e-commerce SEO without hiring every specialist first.
              </p>
              <p className="mt-3 max-w-2xl text-[15px] leading-[1.7] text-slate-600">
                Tell us the work you need. We confirm the scope before anything starts. Rankings, traffic and links are not guaranteed.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="#request-seo-services" className={ctaClass}>
                  {WHITE_LABEL_PRIMARY_CTA}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <Link href="#request-seo-services" className={secondaryClass}>
                  {WHITE_LABEL_SECONDARY_CTA}
                </Link>
              </div>
              <ul className="mt-7 space-y-2.5">
                {[
                  "Built for agencies, consultants and marketing companies",
                  "You present the work under your own brand",
                  "Scope is confirmed before work starts",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14px] font-semibold text-slate-700">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#0f6dff]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_24px_50px_-32px_rgba(11,21,40,0.45)] sm:p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0f6dff]">Services you can request</p>
              <p className="mt-1 font-display text-lg font-bold tracking-tight">SEO execution for your clients</p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {whiteLabelOfferings.map((offering) => {
                  const Icon = offeringIcons[offering.title] ?? Search;
                  return (
                    <li key={offering.title} className="flex min-h-11 items-center gap-2.5 rounded-xl border border-slate-200 bg-[#f7f9fc] px-3 text-[13.5px] font-semibold text-[#0b1528]">
                      <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-[#0f6dff]" />
                      {offering.title}
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 text-[12.5px] leading-relaxed text-slate-500">
                Choose one service or several. The scope is confirmed before work starts.
              </p>
              <Link href="#request-seo-services" className={`${ctaClass} mt-5 w-full`}>
                {WHITE_LABEL_PRIMARY_CTA}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </aside>
          </div>
        </section>

        <section id="what-are-white-label-seo-services" className={`${sectionWhite} scroll-mt-28`}>
          <div className={container}>
            <div className="max-w-3xl">
              <p className={eyebrow}>The service</p>
              <h2 className={`${heading} mt-2`}>What Are White Label SEO Services?</h2>
              <div className={`${lead} mt-4 space-y-4`}>
                <p>
                  White label SEO services are SEO execution you can deliver under your own brand. Webamazee does the agreed search work. Your agency, consultancy or marketing company remains the company your client sees.
                </p>
                <p>
                  Buyers also look for a white label SEO agency, SEO reseller services, or a way to{" "}
                  <Link href="/services/seo-services" className="font-semibold text-[#0f6dff] hover:underline">
                    outsource SEO services
                  </Link>
                  . The offer is the same: you request the SEO, we carry it out, and you deliver it to your clients. The underlying search work is described in our SEO services.
                </p>
              </div>
            </div>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {whiteLabelModel.map((item, index) => (
                <article key={item.title} className="rounded-2xl border border-slate-200 bg-[#f7f9fc] p-5 sm:p-6">
                  <span className="font-display text-sm font-bold text-[#0f6dff]">0{index + 1}</span>
                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="who-needs-white-label-seo" className={`${sectionMuted} scroll-mt-28`}>
          <div className={container}>
            <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
              <div>
                <p className={eyebrow}>Who it is for</p>
                <h2 className={`${heading} mt-2`}>Who Needs White Label SEO?</h2>
                <p className={`${lead} mt-4`}>
                  White label SEO for agencies, consultancies and marketing companies that already have the client relationship and need the execution behind it. If you want SEO for a website you own, start with{" "}
                  <Link href="/services/seo-services" className="font-semibold text-[#0f6dff] hover:underline">
                    SEO services
                  </Link>{" "}
                  and tell us that in the enquiry.
                </p>
              </div>
              <ol className="divide-y divide-slate-200 border-y border-slate-200">
                {whiteLabelAudiences.map((audience, index) => (
                  <li key={audience.title} className="grid grid-cols-[44px_1fr] gap-3 py-5 sm:gap-4">
                    <span className="font-display text-lg font-bold text-[#0f6dff]">0{index + 1}</span>
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-tight">{audience.title}</h3>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-slate-600">{audience.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="our-white-label-seo-services" className={`${sectionWhite} scroll-mt-28`}>
          <div className={container}>
            <div className="max-w-3xl">
              <p className={eyebrow}>Services</p>
              <h2 className={`${heading} mt-2`}>Our White Label SEO Services</h2>
              <p className={`${lead} mt-4`}>
                Request one discipline or several. None of them starts until the scope is confirmed. Each link below describes the underlying service.
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {whiteLabelOfferings.map((offering, index) => {
                const Icon = offeringIcons[offering.title] ?? Search;
                return (
                  <article key={offering.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-4">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#eef4ff] text-[#0f6dff]">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <span className="font-display text-sm font-bold text-[#0f6dff]">0{index + 1}</span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold tracking-tight">{offering.title}</h3>
                    <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-slate-600">{offering.description}</p>
                    {offering.href && offering.linkLabel && (
                      <Link
                        href={offering.href}
                        className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#0f6dff] hover:underline"
                      >
                        {offering.linkLabel}
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="how-delivery-works" className="scroll-mt-28 bg-[#0b1528] py-12 text-white sm:py-14">
          <div className={container}>
            <div className="max-w-3xl">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#87b4ff]">Delivery</p>
              <h2 className="mt-2 font-display text-[1.85rem] font-bold leading-[1.16] tracking-[-0.025em] sm:text-[2.4rem]">
                How Our White Label SEO Delivery Works
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-300 sm:text-base">
                Six steps, from the enquiry to a review of the scope. There is no instant signup between them.
              </p>
            </div>
            <ol className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {whiteLabelSteps.map((step) => (
                <li key={step.step} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <span className="font-display text-sm font-bold text-[#87b4ff]">{step.step}</span>
                  <h3 className="mt-3 font-display text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-slate-300">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="what-is-included" className={`${sectionWhite} scroll-mt-28`}>
          <div className={container}>
            <div className="max-w-3xl">
              <p className={eyebrow}>Scope</p>
              <h2 className={`${heading} mt-2`}>What Is Included in Our SEO Services?</h2>
              <p className={`${lead} mt-4`}>
                An engagement includes the SEO you select and a clear boundary around it. Fees are discussed after we understand the services and sites. This page does not publish prices, discounts or a free trial.
              </p>
            </div>
            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              <article className="rounded-2xl border border-slate-200 bg-[#f7f9fc] p-5 sm:p-6">
                <h3 className="font-display text-xl font-bold">Included</h3>
                <ul className="mt-4 space-y-3">
                  {whiteLabelIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-slate-700">
                      <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#0f6dff]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
              <article className="rounded-2xl border border-[#0b1528] bg-[#0b1528] p-5 text-white sm:p-6">
                <h3 className="font-display text-xl font-bold">Not included</h3>
                <ul className="mt-4 space-y-3">
                  {whiteLabelLimits.map((item) => (
                    <li key={item} className="text-[14.5px] leading-relaxed text-slate-300">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="benefits" className={`${sectionMuted} scroll-mt-28`}>
          <div className={container}>
            <div className="max-w-3xl">
              <p className={eyebrow}>Why outsource</p>
              <h2 className={`${heading} mt-2`}>Benefits of Outsourcing SEO Execution</h2>
              <p className={`${lead} mt-4`}>
                The benefit is practical: you can deliver more SEO under your brand without pretending that one hire covers every part of search.
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {whiteLabelBenefits.map((benefit, index) => (
                <article key={benefit.title} className="border-t-2 border-[#0f6dff] bg-white p-5">
                  <span className="text-[12px] font-bold text-[#0f6dff]">0{index + 1}</span>
                  <h3 className="mt-4 font-display text-lg font-bold">{benefit.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-slate-600">{benefit.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="why-webamazee" className={`${sectionWhite} scroll-mt-28`}>
          <div className={container}>
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
              <div>
                <p className={eyebrow}>Why Webamazee</p>
                <h2 className={`${heading} mt-2`}>Why Choose Webamazee?</h2>
                <div className="mt-6 space-y-5">
                  {whiteLabelReasons.map((reason) => (
                    <article key={reason.title}>
                      <h3 className="font-display text-lg font-bold">{reason.title}</h3>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-slate-600">{reason.text}</p>
                    </article>
                  ))}
                </div>
              </div>
              <aside className="h-fit rounded-2xl border border-slate-200 bg-[#f7f9fc] p-5 sm:p-6">
                <h3 className="font-display text-lg font-bold">What to look for in a white label SEO company</h3>
                <p className="mt-4 text-[14.5px] leading-relaxed text-slate-600">
                  If you are comparing a white label SEO company, look at the scope and the limits, not a ranking promise. Webamazee sells the SEO execution. This page does not publish client counts, certifications or results.
                </p>
                <p className="mt-4 text-[14.5px] leading-relaxed text-slate-600">
                  For the direct service, see{" "}
                  <Link href="/services/seo-services" className="font-semibold text-[#0f6dff] hover:underline">
                    SEO services
                  </Link>
                  . For campaign work outside search, see{" "}
                  <Link href="/services/social-media-marketing" className="font-semibold text-[#0f6dff] hover:underline">
                    social media marketing
                  </Link>
                  . It is a separate service.
                </p>
              </aside>
            </div>
          </div>
        </section>

        <section id="related-services" className={`${sectionMuted} scroll-mt-28`}>
          <div className={container}>
            <div className="max-w-3xl">
              <p className={eyebrow}>Related pages</p>
              <h2 className={`${heading} mt-2`}>Related SEO services</h2>
              <p className={`${lead} mt-4`}>
                These pages describe the underlying services. They are included in a white label engagement only when the scope says so.
              </p>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {whiteLabelRelatedLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-[#0f6dff]/40"
                  >
                    <span className="inline-flex items-center gap-1.5 font-display text-[15px] font-bold text-[#0b1528] group-hover:text-[#0f6dff]">
                      {link.label}
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <span className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{link.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="faq" className={`${sectionWhite} scroll-mt-28`}>
          <div className={`${container} grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16`}>
            <div>
              <p className={eyebrow}>FAQ</p>
              <h2 className={`${heading} mt-2`}>Frequently Asked Questions</h2>
              <p className={`${lead} mt-4`}>
                Straight answers about the service, scope and how to request it. If your question is not here, use the enquiry form or{" "}
                <Link href="/contact" className="font-semibold text-[#0f6dff] hover:underline">
                  contact the team
                </Link>
                .
              </p>
            </div>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {WHITE_LABEL_FAQS.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-display text-[16px] font-bold leading-snug focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0f6dff] [&::-webkit-details-marker]:hidden">
                    <span>{faq.q}</span>
                    <span aria-hidden="true" className="text-[#0f6dff] group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-5 text-[14px] leading-[1.7] text-slate-600">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="request-seo-services" className="scroll-mt-28 bg-[#0b1528] py-12 text-white sm:py-14">
          <div className={`${container} grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-12`}>
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#87b4ff]">Request the service</p>
              <h2 className="mt-2 font-display text-[1.85rem] font-bold leading-[1.16] tracking-[-0.025em] sm:text-[2.4rem]">
                Get White Label SEO Services
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-300">
                Tell us which SEO you need to deliver under your brand. Request an SEO consultation through the same form. We will use the enquiry to confirm the scope. It does not publish a price, create an account or start work.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href="#wls-name" className={ctaClass}>
                  {WHITE_LABEL_PRIMARY_CTA}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
                <a href="#wls-name" className={`${secondaryOnDark} font-display`}>
                  {WHITE_LABEL_SECONDARY_CTA}
                </a>
              </div>
              <p className="mt-5 text-[13px] leading-relaxed text-slate-400">
                Both actions open this service enquiry. The automated homepage check remains available at{" "}
                <Link href="/free-seo-audit" className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:decoration-white">
                  /free-seo-audit
                </Link>
                . It is not this enquiry.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-5 text-[#0b1528] sm:p-6">
              <h3 className="font-display text-xl font-bold">Service enquiry</h3>
              <p className="mt-1 text-[14px] leading-relaxed text-slate-600">
                Use this form to request white label SEO services or an SEO consultation. We reply through the same contact process used for other Webamazee service enquiries.
              </p>
              <div className="mt-5">
                <WhiteLabelSeoEnquiryForm />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
