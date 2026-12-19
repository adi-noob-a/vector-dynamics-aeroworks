"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { company, mainNav } from "@/lib/site";
import { Logo } from "./logo";

const mobileNav = [
  ...mainNav,
  { index: "06", href: "/contact", label: "Contact" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [openedPath, setOpenedPath] = useState<string | null>(null);
  const open = openedPath === pathname;
  const setOpen = (next: boolean | ((v: boolean) => boolean)) => {
    const resolved = typeof next === "function" ? next(open) : next;
    setOpenedPath(resolved ? pathname : null);
  };
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const prevOpen = useRef(false);

  // Body scroll lock, Esc close, focus trap, and focus restoration
  useEffect(() => {
    if (!open) {
      if (prevOpen.current) {
        menuButtonRef.current?.focus();
      }
      prevOpen.current = false;
      return;
    }
    prevOpen.current = true;
    document.body.style.overflow = "hidden";

    const drawer = drawerRef.current;
    const focusables = drawer?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    focusables?.[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenedPath(null);
        return;
      }
      if (e.key === "Tab" && focusables && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href.includes("#")) return false;
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-midnight">
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <Link
          href="/"
          aria-label="Vector Dynamics Aeroworks home"
          onClick={() => setOpen(false)}
          className="inline-flex shrink-0 items-center py-1"
        >
          <Logo size="header" />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center lg:flex">
          <nav aria-label="Primary" className="flex items-center gap-6 xl:gap-8">
            {mainNav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={
                    "group relative inline-flex min-h-11 items-center gap-2 font-mono text-[0.8125rem] font-medium tracking-[0.10em] uppercase transition-colors duration-200 " +
                    (active ? "text-titanium-light" : "text-titanium hover:text-titanium-light")
                  }
                >
                  <span className={active ? "text-blue" : "text-ice"}>{item.index}</span>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={
                      "absolute right-0 bottom-2 left-0 h-px origin-left transition-transform duration-200 " +
                      (active
                        ? "scale-x-100 bg-blue"
                        : "scale-x-0 bg-titanium-light group-hover:scale-x-100")
                    }
                  />
                </Link>
              );
            })}
          </nav>

          <span className="mx-6 h-6 w-px bg-white/[0.12]" aria-hidden="true" />

          <Link
            href="/contact"
            className="group inline-flex h-11 items-center gap-2 rounded-[2px] bg-blue-deep px-5 text-[0.875rem] font-medium text-white transition-colors duration-200 hover:bg-blue-press active:bg-blue-press"
          >
            <span>Make an enquiry</span>
            <span
              aria-hidden="true"
              className="inline-block font-mono transition-transform duration-200 group-hover:translate-x-[3px]"
            >
              →
            </span>
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="inline-flex h-11 items-center rounded-[2px] bg-blue-deep px-4 text-[0.875rem] font-medium text-white transition-colors hover:bg-blue-press active:bg-blue-press"
          >
            Enquire
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/[0.14] text-titanium-light transition-colors hover:border-white/40"
          >
            <span className="relative block h-3.5 w-5" aria-hidden="true">
              <span
                className={
                  "absolute left-0 block h-px w-5 bg-current transition-transform duration-200 " +
                  (open ? "top-[6px] rotate-45" : "top-[2px]")
                }
              />
              <span
                className={
                  "absolute left-0 block h-px w-5 bg-current transition-transform duration-200 " +
                  (open ? "top-[6px] -rotate-45" : "top-[10px]")
                }
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile full-screen drawer */}
      {open ? (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-x-0 top-16 bottom-0 z-50 flex flex-col overflow-y-auto border-t border-white/[0.08] bg-midnight lg:hidden"
        >
          <div className="container-x flex flex-1 flex-col py-6">
            <p className="dossier-label border-b border-white/[0.08] pb-3 text-ice">MENU · VDA</p>

            <nav aria-label="Mobile" className="flex flex-col">
              {mobileNav.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className="flex min-h-16 items-center gap-4 border-b border-white/[0.08] text-titanium-light transition-colors hover:bg-white/[0.03]"
                  >
                    <span className="mono-index w-8 shrink-0 text-blue">{item.index}</span>
                    <span className="text-[1.625rem] leading-none font-medium tracking-[-0.02em]">
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto border-t border-white/[0.12] pt-6">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="flex h-[52px] w-full items-center justify-center gap-2 rounded-[2px] bg-blue-deep px-6 text-[0.9375rem] font-medium text-white transition-colors hover:bg-blue-press"
              >
                <span>Make an enquiry</span>
                <span aria-hidden="true" className="font-mono">→</span>
              </Link>

              <div className="mt-5 flex flex-col">
                <a
                  href={"mailto:" + company.email}
                  className="flex min-h-11 items-center font-mono text-[0.8125rem] text-titanium-light underline decoration-white/25 underline-offset-4 hover:text-blue-bright"
                >
                  {company.email}
                </a>
                <a
                  href={company.phoneHref}
                  className="flex min-h-11 items-center font-mono text-[0.8125rem] text-titanium-light underline decoration-white/25 underline-offset-4 hover:text-blue-bright"
                >
                  {company.phoneDisplay}
                </a>
                <p className="mt-2 font-mono text-[0.75rem] tracking-[0.06em] text-ice uppercase">
                  {company.address.city}, {company.address.region}, {company.address.country}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
