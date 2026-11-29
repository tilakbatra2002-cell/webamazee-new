"use client";

/**
 * Mobile bottom tab bar.
 *
 * A thumb-reachable row of the five main destinations — Home, About, Services,
 * Portfolio and Contact — shown only on phones. Icons only, no labels, and no
 * dropdowns: the reference asked for a plain icon row, so Services navigates to
 * /services rather than opening the nested list (that stays in the slide-out
 * menu, reachable from the header).
 *
 * The active destination is marked by tint plus a small dot underneath, not a
 * background pill: a pill behind a lone glyph reads as a button sitting inside
 * an otherwise empty bar, which looked heavier than the page above it.
 *
 * The bar is fixed, so two things must follow it:
 *   - the page gets bottom padding so the footer's last row is never hidden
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
      className="mobile-tabbar fixed inset-x-0 bottom-0 z-[72] border-t border-[#e8eef8] bg-white pb-[env(safe-area-inset-bottom)] xl:hidden"
    >
      <ul className="mx-auto flex h-14 max-w-[420px] items-stretch justify-between px-1">
        {TABS.map(({ href, label, Icon }) => {
          const active = isActive(href);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                className={[
                  "relative flex h-full w-full flex-col items-center justify-center gap-[5px] rounded-lg",
                  "transition-colors duration-150",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-1",
                  active ? "text-[#0f6dff]" : "text-slate-400 active:text-slate-600",
                ].join(" ")}
              >
                <Icon
                  className="h-[22px] w-[22px]"
                  strokeWidth={active ? 2.1 : 1.75}
                  aria-hidden
                />
                <span
                  aria-hidden
                  className={[
                    "h-[3px] w-[3px] rounded-full transition-colors duration-150",
                    active ? "bg-[#0f6dff]" : "bg-transparent",
                  ].join(" ")}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
