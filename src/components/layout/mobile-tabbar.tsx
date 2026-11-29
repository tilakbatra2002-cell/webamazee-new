"use client";

/**
 * Mobile bottom tab bar.
 *
 * A thumb-reachable row of the five main destinations — Home, About, Services,
 * Contact and Portfolio — shown only on phones. Icons only, no labels, and no
 * dropdowns: the reference asked for a plain icon row, so Services navigates to
 * /services rather than opening the nested list (that stays in the slide-out
 * menu, reachable from the header).
 *
 * The bar is fixed, so two things must follow it:
 *   - the page gets bottom padding so the footer's last line is never hidden
 *     underneath it,
 *   - the floating WhatsApp, assistant and audit controls step up above it.
 * Both are expressed with a CSS custom property on the root element so there
 * is a single number to change.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, Home, Info, LayoutGrid, Mail } from "lucide-react";

const TABS = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/about", label: "About Us", Icon: Info },
  { href: "/services", label: "Services", Icon: LayoutGrid },
  { href: "/portfolio", label: "Portfolio", Icon: Briefcase },
  { href: "/contact", label: "Contact Us", Icon: Mail },
] as const;

export function MobileTabBar() {
  const pathname = usePathname() ?? "/";

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav
      aria-label="Primary mobile navigation"
      className="mobile-tabbar fixed inset-x-0 bottom-0 z-[72] border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md xl:hidden"
    >
      <ul className="mx-auto flex h-[60px] max-w-md items-stretch justify-around px-2">
        {TABS.map(({ href, label, Icon }) => {
          const active = isActive(href);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                className={[
                  "group relative mx-auto flex h-full w-full max-w-[68px] flex-col items-center justify-center gap-1 rounded-xl transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2",
                  active ? "text-[#0f6dff]" : "text-slate-500 hover:text-ink",
                ].join(" ")}
              >
                {/* Active indicator: a soft pill behind the glyph. */}
                <span
                  aria-hidden
                  className={[
                    "absolute inset-x-2 top-1.5 h-8 rounded-full transition-colors",
                    active ? "bg-brand-50" : "bg-transparent",
                  ].join(" ")}
                />
                <Icon
                  className="relative h-[21px] w-[21px]"
                  strokeWidth={active ? 2.35 : 1.9}
                  aria-hidden
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
