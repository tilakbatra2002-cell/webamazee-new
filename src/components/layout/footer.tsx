"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Linkedin,
  Instagram,
  Facebook,
  CalendarDays,
  Mail,
  Phone,
  ArrowUp,
  ArrowRight,
  Check,
  Loader2,
  MapPin,
} from "lucide-react";
import { Logo } from "./logo";
import { serviceLinks, productLinks } from "@/lib/nav";
import { submitWebsiteForm } from "@/lib/forms/submit-form";

const featuredHrefs = [
  "/services/website-development",
  "/services/website-redesign",
  "/services/ecommerce-development",
  "/services/seo-services",
  "/services/local-seo",
  "/services/ai-seo",
  "/services/white-label-seo",
];

const serviceLabelOverrides: Record<string, string> = {
  "/services/website-development": "Website Development",
  "/services/website-redesign": "Website Redesign",
  "/services/ecommerce-development": "E-Commerce Development",
  "/services/seo-services": "SEO Services",
  "/services/white-label-seo": "White Label SEO",
};

const featuredServices = featuredHrefs
  .map((href) => {
    const override = serviceLabelOverrides[href];
    if (override) return { label: override, href };
    const match = serviceLinks.find((s) => s.href === href);
    return match ? { label: match.short, href: match.href } : null;
  })
  .filter((s): s is { label: string; href: string } => Boolean(s));

const company = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Free SEO audit", href: "/free-seo-audit" },
  { label: "Contact", href: "/contact" },
];

const products = productLinks.map((p) => ({ label: p.short, href: p.href }));

const industries = [
  { label: "Ecommerce", href: "/seo-for-ecommerce" },
  { label: "SaaS", href: "/seo-for-saas" },
  { label: "Local business", href: "/seo-for-local-business" },
  { label: "Healthcare", href: "/seo-for-healthcare" },
];

const locations = [
  { label: "Zirakpur", href: "/services-in-zirakpur" },
  { label: "Chandigarh", href: "/services-in-chandigarh" },
  { label: "Mohali", href: "/services-in-mohali" },
  { label: "Panchkula", href: "/services-in-panchkula" },
  { label: "New Zealand", href: "/services-in-new-zealand" },
  { label: "UAE", href: "/services-in-uae" },
  { label: "USA", href: "/services-in-usa" },
  { label: "UK", href: "/services-in-uk" },
];

const legal = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Sitemap", href: "/sitemap" },
];

const socials = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    ariaLabel: "Webamazee on LinkedIn",
    href: "https://www.linkedin.com/in/webamazee-tech-15113a3bb/",
  },
  {
    icon: Instagram,
    label: "Instagram",
    ariaLabel: "Webamazee on Instagram",
    href: "https://www.instagram.com/webamazee/",
  },
  {
    icon: Facebook,
    label: "Facebook",
    ariaLabel: "Webamazee on Facebook",
    href: "https://www.facebook.com/people/Webamazee/61589420618603/",
  },
  {
    icon: CalendarDays,
    label: "Calendly",
    ariaLabel: "Book a meeting on Calendly",
    href: "https://calendly.com/webamazee0411/30min",
  },
];

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [subscribeError, setSubscribeError] = useState("");

  async function onSubscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setSubscribeError("");
    setSubscribed(false);
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      await submitWebsiteForm(
        "Footer Newsletter Subscription",
        { email: String(data.get("email") ?? "") },
        String(data.get("websiteConfirm") ?? "")
      );
      setSubscribed(true);
      form.reset();
    } catch (error) {
      setSubscribeError(
        error instanceof Error
          ? error.message
          : "We could not subscribe you. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer className="relative border-t border-[#d8e5f5] bg-gradient-to-b from-[#f8fbff] via-[#f1f6fd] to-[#eaf2fb] text-[#0b1528]">
      {/* Top subtle brand glow hairline */}
      <div
        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#0f6dff] to-transparent opacity-80"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-[1320px] px-4 pb-8 pt-12 sm:px-6 sm:pt-14 lg:px-8">
        {/* Main 12-column grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Brand & company info */}
          <div className="space-y-4 md:col-span-2 lg:col-span-4">
            <Link
              href="/"
              aria-label="Webamazee home"
              className="inline-flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f6dff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f5f9ff]"
            >
              <Logo className="[&_img]:h-8 sm:[&_img]:h-9" />
            </Link>

            <p className="max-w-[340px] text-[13.5px] leading-[1.65] text-slate-600">
              AI-assisted digital marketing, website development, SEO and custom software solutions for growth-minded businesses in India and worldwide.
            </p>

            <p className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-slate-500">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0f6dff]" aria-hidden="true" />
              Mohali, Punjab (Tricity) · Worldwide Delivery
            </p>

            {/* Live status badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[12px] font-semibold text-emerald-800">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available for new projects
            </div>

            {/* Social icons */}
            <div className="pt-1">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-slate-400">
                Connect with us
              </p>
              <ul className="mt-2.5 flex flex-wrap items-center gap-2">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.ariaLabel}
                      title={s.label}
                      className="grid h-9 w-9 place-items-center rounded-lg border border-[#dbe6f4] bg-white text-slate-600 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0f6dff] hover:bg-[#0f6dff] hover:text-white hover:shadow-md hover:shadow-[#0f6dff]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f6dff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f5f9ff]"
                    >
                      <s.icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between border-b border-[#dce7f5] pb-2.5">
              <h3 className="font-display text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#0b1528]">
                Services
              </h3>
              <Link
                href="/services"
                className="text-[11.5px] font-semibold text-[#0f6dff] transition-colors hover:text-[#0b57d0]"
              >
                View all
              </Link>
            </div>

            <ul className="mt-3.5 space-y-2.5">
              {featuredServices.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-600 transition-all duration-150 hover:translate-x-1 hover:text-[#0f6dff]"
                  >
                    <span className="h-1 w-1 rounded-full bg-slate-300 transition-colors group-hover:bg-[#0f6dff]" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/services"
              className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-bold text-[#0f6dff] transition-colors hover:text-[#0b57d0]"
            >
              All {serviceLinks.length} services
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>

          {/* Products & Company */}
          <div className="grid grid-cols-2 gap-x-5 lg:col-span-3">
            {/* Products */}
            <div>
              <div className="border-b border-[#dce7f5] pb-2.5">
                <h3 className="font-display text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#0b1528]">
                  Products
                </h3>
              </div>
              <ul className="mt-3.5 space-y-2.5">
                {products.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-600 transition-all duration-150 hover:translate-x-1 hover:text-[#0f6dff]"
                    >
                      <span className="h-1 w-1 rounded-full bg-slate-300 transition-colors group-hover:bg-[#0f6dff]" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/products"
                className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-bold text-[#0f6dff] transition-colors hover:text-[#0b57d0]"
              >
                All products
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>

            {/* Company */}
            <div>
              <div className="border-b border-[#dce7f5] pb-2.5">
                <h3 className="font-display text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#0b1528]">
                  Company
                </h3>
              </div>
              <ul className="mt-3.5 space-y-2.5">
                {company.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-600 transition-all duration-150 hover:translate-x-1 hover:text-[#0f6dff]"
                    >
                      <span className="h-1 w-1 rounded-full bg-slate-300 transition-colors group-hover:bg-[#0f6dff]" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact & Newsletter Box */}
          <div className="rounded-2xl border border-[#dbe6f4] bg-white/90 p-5 shadow-[0_12px_32px_-16px_rgba(15,109,255,0.08)] backdrop-blur-sm lg:col-span-3">
            <h3 className="font-display text-[13px] font-bold uppercase tracking-[0.08em] text-[#0b1528]">
              Get in Touch
            </h3>
            <p className="mt-1.5 text-[13px] leading-[1.6] text-slate-600">
              Tell us what you want to build or rank, and we will chart the shortest route.
            </p>

            <ul className="mt-3.5 space-y-2 text-[13px]">
              <li>
                <a
                  href="tel:+918360532487"
                  className="group inline-flex items-center gap-2.5 font-semibold text-slate-700 transition-colors hover:text-[#0f6dff]"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-md bg-[#eef4ff] text-[#0f6dff] transition-colors group-hover:bg-[#0f6dff] group-hover:text-white">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  +91 83605 32487
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@webamazee.com"
                  className="group inline-flex items-center gap-2.5 font-medium text-slate-700 transition-colors hover:text-[#0f6dff]"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-md bg-[#eef4ff] text-[#0f6dff] transition-colors group-hover:bg-[#0f6dff] group-hover:text-white">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  info@webamazee.com
                </a>
              </li>
            </ul>

            <div className="mt-4">
              <Link
                href="/contact"
                className="inline-flex min-h-9 w-full items-center justify-center gap-2 rounded-xl bg-[#0f6dff] px-4 py-2 font-display text-[13px] font-bold text-white shadow-sm transition-all duration-150 hover:bg-[#0b57d0] hover:shadow-md hover:shadow-[#0f6dff]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f6dff]"
              >
                Start a conversation
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Newsletter */}
            <div className="mt-4 border-t border-[#e8eff8] pt-3.5">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-slate-500">
                Monthly Insights
              </p>
              <p className="mt-0.5 text-[12px] text-slate-500">
                Actionable SEO and web tips once a month.
              </p>

              <form onSubmit={onSubscribe} className="mt-2.5">
                <input
                  name="websiteConfirm"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-px w-px opacity-0"
                />
                <div className="relative flex items-center">
                  <input
                    id="footer-newsletter-email"
                    name="email"
                    type="email"
                    required
                    placeholder="Your work email"
                    onChange={() => {
                      if (subscribed) setSubscribed(false);
                      if (subscribeError) setSubscribeError("");
                    }}
                    className="h-9 w-full rounded-xl border border-[#dbe6f4] bg-white pl-3 pr-10 text-[12.5px] text-[#0b1528] outline-none transition-all placeholder:text-slate-400 focus:border-[#0f6dff] focus:ring-2 focus:ring-[#0f6dff]/15"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    aria-label="Subscribe to Webamazee insights"
                    className="absolute right-1 grid h-7 w-7 place-items-center rounded-lg bg-[#0f6dff] text-white transition-colors duration-150 hover:bg-[#0b57d0] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitting ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : subscribed ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
                <p
                  role={subscribeError ? "alert" : undefined}
                  className={`mt-1.5 text-[11px] leading-snug ${
                    subscribeError ? "text-rose-600" : "text-slate-500"
                  }`}
                >
                  {subscribeError ||
                    (subscribed ? "Subscribed. Thank you." : "No spam, unsubscribe anytime.")}
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* Industries & Locations */}
        <div className="mt-10 space-y-4 border-t border-[#dce7f5] pt-7">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <span className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-slate-700 sm:w-24 sm:shrink-0">
              Industries
            </span>
            <ul className="flex flex-wrap items-center gap-1.5">
              {industries.map((industry) => (
                <li key={industry.href}>
                  <Link
                    href={industry.href}
                    className="inline-block rounded-lg border border-[#dbe6f4] bg-white/80 px-2.5 py-1 text-[12px] font-medium text-slate-600 transition-all hover:border-[#0f6dff] hover:bg-white hover:text-[#0f6dff] hover:shadow-sm"
                  >
                    {industry.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/industries"
                  className="inline-flex items-center gap-1 rounded-lg border border-transparent px-2.5 py-1 text-[12px] font-bold text-[#0f6dff] transition-colors hover:text-[#0b57d0]"
                >
                  All industries <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <span className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-slate-700 sm:w-24 sm:shrink-0">
              Locations
            </span>
            <ul className="flex flex-wrap items-center gap-1.5">
              {locations.map((location) => (
                <li key={location.href}>
                  <Link
                    href={location.href}
                    className="inline-block rounded-lg border border-[#dbe6f4] bg-white/80 px-2.5 py-1 text-[12px] font-medium text-slate-600 transition-all hover:border-[#0f6dff] hover:bg-white hover:text-[#0f6dff] hover:shadow-sm"
                  >
                    {location.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col gap-3 border-t border-[#dce7f5] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12.5px] text-slate-500">
            © {new Date().getFullYear()} Webamazee. All rights reserved. AI-assisted digital marketing, SEO and web solutions.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[12.5px] font-medium text-slate-600 transition-colors hover:text-[#0f6dff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f6dff]"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#dbe6f4] bg-white px-2.5 text-[12px] font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0f6dff] hover:text-[#0f6dff] hover:shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f6dff]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
