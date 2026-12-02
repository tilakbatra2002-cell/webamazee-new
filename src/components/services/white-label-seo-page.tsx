import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Check,
  FileSearch,
  Handshake,
  MapPin,
  Search,
  Settings2,
  ShoppingBag,
  Link2,
  PenLine,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { WhiteLabelPartnershipForm } from "@/components/services/white-label-partnership-form";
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
  whiteLabelAudiences,
  whiteLabelBenefits,
  whiteLabelEngagement,
  whiteLabelOfferings,
  whiteLabelReasons,
  whiteLabelRelatedLinks,
  whiteLabelSteps,
  WHITE_LABEL_FAQS,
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

const boundaries = [
  {
    label: "Stays with you",
    items: ["Client relationship", "Brand and presentation", "What you promise clients"],
  },
  {
    label: "Webamazee supports",
    items: ["Agreed SEO execution", "Findings your team can review", "A scope confirmed before work starts"],
  },
  {
    label: "Not part of this offer",
    items: ["Branded portal or dashboard", "Automated white-label reports", "Ranking or traffic guarantees"],
  },
];

const ctaClass = `${primary} font-display`;
const secondaryClass = `${secondary} font-display`;

export function WhiteLabelSeoPage() {
  return (
    <div className="min-h-screen bg-white pt-16 text-[#0b1528] selection:bg-[#0f6dff]/15 selection:text-[#0b57d0] sm:pt-20">
      <div id="main-content" className="overflow-x-clip">
        <section className="border-b border-slate-200/80 bg-[#f4f8ff] py-10 sm:py-14">
          <div className={`${container} grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14`}>
            <div>
              <Breadcrumb
                align="start"
                crumbs={[
                  { label: "Services", href: "/services" },
                  { label: "White Label SEO" },
                ]}
              />
              <p className={`${eyebrow} mt-6`}>White label SEO for agencies</p>
              <h1 className="mt-3 max-w-3xl font-display text-[2.15rem] font-bold leading-[1.08] tracking-[-0.035em] text-[#0b1528] sm:text-[3.15rem] lg:text-[3.6rem]">
                White Label SEO Services for Agencies
              </h1>
              <p className="mt-4 font-display text-[1.35rem] font-bold leading-tight tracking-[-0.03em] text-[#0f6dff] sm:text-[1.7rem]">
                Deliver SEO under your own brand.
              </p>
              <p className="mt-5 max-w-2xl text-[16px] leading-[1.7] text-slate-600 sm:text-[17px]">
                Webamazee supports agencies, studios and consultants with SEO execution while you keep the client relationship and present the work under your own brand.
              </p>
              <p className="mt-3 max-w-2xl text-[15px] leading-[1.7] text-slate-600">
                This is a delivery partnership, not a self-serve product, a free trial or a promise of rankings.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="#discuss-partnership" className={ctaClass}>
                  Discuss a Partnership
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <Link href="/contact" className={secondaryClass}>
                  Contact Our Team
                </Link>
              </div>
              <ul className="mt-7 space-y-2.5">
                {[
                  "Your client relationship stays with you",
                  "Scope is agreed before any work starts",
                  "No ranking, traffic or link guarantees",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14px] font-semibold text-slate-700">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#0f6dff]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_24px_50px_-32px_rgba(11,21,40,0.45)] sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#eef4ff] text-[#0f6dff]">
                  <Handshake aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0f6dff]">Partnership boundary</p>
                  <p className="font-display text-lg font-bold tracking-tight">What each side owns</p>
                </div>
              </div>
              <div className="mt-5 space-y-4">
                {boundaries.map((group) => (
                  <div key={group.label} className="rounded-xl border border-slate-200 bg-[#f7f9fc] p-4">
                    <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-slate-500">{group.label}</p>
                    <ul className="mt-2 space-y-1.5">
                      {group.items.map((item) => (
                        <li key={item} className="text-[14px] font-semibold leading-6 text-[#0b1528]">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[12.5px] leading-relaxed text-slate-500">
                These boundaries apply to every partnership discussed from this page.
              </p>
            </aside>
          </div>
        </section>

        <section id="who-needs" className={`${sectionWhite} scroll-mt-28`}>
          <div className={container}>
            <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
              <div>
                <p className={eyebrow}>Who it is for</p>
                <h2 id="who-needs-heading" className={`${heading} mt-2`}>
                  Who needs white label SEO services?
                </h2>
                <p className={`${lead} mt-4`}>
                  White label SEO is for teams that sell or recommend search and need execution behind their own brand. A business can also ask us to work on its own site. That is a direct engagement, not white label, unless you want it presented another way.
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

        <section id="what-is-white-label-seo" className={`${sectionMuted} scroll-mt-28`}>
          <div className={container}>
            <div className="max-w-3xl">
              <p className={eyebrow}>Definition</p>
              <h2 className={`${heading} mt-2`}>What is white label SEO?</h2>
              <div className={`${lead} mt-4 space-y-4`}>
                <p>
                  White label SEO means a delivery partner carries out agreed search work while the agency, studio or consultant keeps the client relationship and presents the work under its own brand. The same arrangement is sometimes called SEO reseller services, or a way to outsource SEO services. The useful distinction is the boundary: you remain the client-facing company.
                </p>
                <p>
                  Webamazee can be that white label SEO partner. We are not a marketplace, and this page does not publish reseller packages or prices. The underlying search work is the same work described in our{" "}
                  <Link href="/services/seo-services" className="font-semibold text-[#0f6dff] hover:underline">
                    SEO services
                  </Link>
                  .
                </p>
              </div>
            </div>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <h3 className="font-display text-xl font-bold">What stays with your agency</h3>
                <ul className="mt-4 space-y-3 text-[14.5px] leading-relaxed text-slate-600">
                  <li>The client relationship and the commercial conversation.</li>
                  <li>How the work is presented, and under which brand.</li>
                  <li>What you choose to sell, and what you choose to promise.</li>
                </ul>
              </article>
              <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <h3 className="font-display text-xl font-bold">What Webamazee supports</h3>
                <ul className="mt-4 space-y-3 text-[14.5px] leading-relaxed text-slate-600">
                  <li>Agreed SEO execution across the services below.</li>
                  <li>Findings and recommendations your team can review.</li>
                  <li>A scope that can cover one discipline or several.</li>
                </ul>
              </article>
              <article className="rounded-2xl border border-[#0b1528] bg-[#0b1528] p-5 text-white sm:p-6">
                <h3 className="font-display text-xl font-bold">What we do not claim</h3>
                <ul className="mt-4 space-y-3 text-[14.5px] leading-relaxed text-slate-300">
                  <li>A branded reporting portal or client dashboard.</li>
                  <li>Direct account management of your clients.</li>
                  <li>Automated white-label reports, or ranking and traffic guarantees.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="services-offered" className={`${sectionWhite} scroll-mt-28`}>
          <div className={container}>
            <div className="max-w-3xl">
              <p className={eyebrow}>Delivery scope</p>
              <h2 className={`${heading} mt-2`}>White label SEO services offered</h2>
              <p className={`${lead} mt-4`}>
                These are the SEO disciplines we can discuss. A partnership does not have to include every item, and none of them starts until the scope is confirmed.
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

        <section id="how-it-works" className="scroll-mt-28 bg-[#0b1528] py-12 text-white sm:py-14">
          <div className={container}>
            <div className="max-w-3xl">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#87b4ff]">Partnership workflow</p>
              <h2 className="mt-2 font-display text-[1.85rem] font-bold leading-[1.16] tracking-[-0.025em] sm:text-[2.4rem]">
                How the white label SEO partnership works
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-300 sm:text-base">
                Six steps, from the first conversation to a review of the scope. There is no instant signup between them.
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

        <section id="benefits" className={`${sectionWhite} scroll-mt-28`}>
          <div className={container}>
            <div className="max-w-3xl">
              <p className={eyebrow}>For agencies</p>
              <h2 className={`${heading} mt-2`}>Benefits for digital marketing agencies</h2>
              <p className={`${lead} mt-4`}>
                The benefit is practical: you can offer search work without pretending that one hire, or one supplier claim, covers every part of it.
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {whiteLabelBenefits.map((benefit, index) => (
                <article key={benefit.title} className="border-t-2 border-[#0f6dff] bg-[#f7f9fc] p-5">
                  <span className="text-[12px] font-bold text-[#0f6dff]">0{index + 1}</span>
                  <h3 className="mt-4 font-display text-lg font-bold">{benefit.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-slate-600">{benefit.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="why-webamazee" className={`${sectionMuted} scroll-mt-28`}>
          <div className={container}>
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
              <div>
                <p className={eyebrow}>Why Webamazee</p>
                <h2 className={`${heading} mt-2`}>Why choose Webamazee as your SEO delivery partner?</h2>
                <div className="mt-6 space-y-5">
                  {whiteLabelReasons.map((reason) => (
                    <article key={reason.title}>
                      <h3 className="font-display text-lg font-bold">{reason.title}</h3>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-slate-600">{reason.text}</p>
                    </article>
                  ))}
                </div>
              </div>
              <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <Building2 aria-hidden="true" className="h-5 w-5 text-[#0f6dff]" />
                  <h3 className="font-display text-lg font-bold">A white label SEO company, narrowly defined</h3>
                </div>
                <p className="mt-4 text-[14.5px] leading-relaxed text-slate-600">
                  If you are comparing a white label SEO agency, judge the scope and the limits, not a ranking promise. Webamazee can deliver agreed SEO for agencies. We do not publish a reseller catalogue, and we do not claim certifications, client counts or results that this page cannot support.
                </p>
                <p className="mt-4 text-[14.5px] leading-relaxed text-slate-600">
                  For campaign work outside search, see{" "}
                  <Link href="/services/social-media-marketing" className="font-semibold text-[#0f6dff] hover:underline">
                    social media marketing
                  </Link>
                  . It is a separate service, not part of this partnership by default.
                </p>
              </aside>
            </div>
          </div>
        </section>

        <section id="engagement" className={`${sectionWhite} scroll-mt-28`}>
          <div className={container}>
            <div className="max-w-3xl">
              <p className={eyebrow}>Engagement</p>
              <h2 className={`${heading} mt-2`}>Flexible partnership, scoped to the work</h2>
              <p className={`${lead} mt-4`}>
                Whether you describe this as a white label SEO partner or a way to outsource SEO services, the commercial shape is the same. We do not publish prices, retainers, discounts or a free trial. After you tell us what you need, we discuss the scope and the fee.
              </p>
            </div>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {whiteLabelEngagement.map((item, index) => (
                <article key={item.title} className="rounded-2xl border border-slate-200 p-5 sm:p-6">
                  <span className="font-display text-sm font-bold text-[#0f6dff]">0{index + 1}</span>
                  <h3 className="mt-3 font-display text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{item.text}</p>
                </article>
              ))}
            </div>
            <p className="mt-6 max-w-3xl text-[14px] leading-relaxed text-slate-500">
              There is no instant signup. Discuss a Partnership sends the enquiry on this page. Contact Our Team opens the general contact page. They are different actions.
            </p>
          </div>
        </section>

        <section id="related-services" className={`${sectionMuted} scroll-mt-28`}>
          <div className={container}>
            <div className="max-w-3xl">
              <p className={eyebrow}>Related pages</p>
              <h2 className={`${heading} mt-2`}>Related SEO and marketing services</h2>
              <p className={`${lead} mt-4`}>
                These pages describe the underlying services. They are not automatically included in a white label engagement.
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
              <h2 className={`${heading} mt-2`}>Frequently asked questions</h2>
              <p className={`${lead} mt-4`}>
                Straight answers about scope, client contact, reporting and how to start. If your question is not here, use the partnership form or{" "}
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

        <section id="discuss-partnership" className="scroll-mt-28 bg-[#0b1528] py-12 text-white sm:py-14">
          <div className={`${container} grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-12`}>
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#87b4ff]">Start a partnership</p>
              <h2 className="mt-2 font-display text-[1.85rem] font-bold leading-[1.16] tracking-[-0.025em] sm:text-[2.4rem]">
                Discuss a white label SEO partnership
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-300">
                Tell us about your agency and the SEO support you need. We will use the enquiry to discuss scope. This form does not publish a price, create an account or start a free trial.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href="#wl-name" className={ctaClass}>
                  Discuss a Partnership
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
                <Link href="/contact" className={`${secondaryOnDark} font-display`}>
                  Contact Our Team
                </Link>
              </div>
              <p className="mt-5 text-[13px] leading-relaxed text-slate-400">
                The free SEO audit remains available at{" "}
                <Link href="/free-seo-audit" className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:decoration-white">
                  /free-seo-audit
                </Link>
                . It checks a homepage. It is not this partnership enquiry.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-5 text-[#0b1528] sm:p-6">
              <h3 className="font-display text-xl font-bold">Partnership enquiry</h3>
              <p className="mt-1 text-[14px] leading-relaxed text-slate-600">
                For agencies, consultants and businesses that want an SEO delivery conversation. We use these details to reply. This form does not confirm a security certification or a standard NDA.
              </p>
              <div className="mt-5">
                <WhiteLabelPartnershipForm />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
