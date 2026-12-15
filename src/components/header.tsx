"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./logo";

const nav = [
  { href: "/engines", label: "Engines" },
  { href: "/ecu", label: "Engine Control" },
  { href: "/engineering", label: "Engineering" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-midnight/80 backdrop-blur-xl">
      <div className="container-x flex h-[5rem] items-center justify-between gap-3 lg:h-[6rem]">
        <Link href="/" aria-label="Vector Dynamics Aeroworks home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={
                "relative inline-flex min-h-11 items-center px-1 text-[0.9rem] tracking-wide transition-colors hover:text-silver " +
                (isActive(item.href)
                  ? "text-silver after:absolute after:bottom-1 after:left-1 after:h-px after:w-[calc(100%-0.5rem)] after:bg-blue"
                  : "text-titanium")
              }
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="ml-2 inline-flex min-h-11 items-center rounded bg-blue-deep px-5 text-[0.875rem] font-medium text-white transition-colors hover:bg-blue"
          >
            Make an enquiry
          </Link>
        </nav>

        <div className="flex items-center gap-1 lg:hidden">
        <Link
          href="/contact"
          onClick={() => setOpen(false)}
          className="inline-flex min-h-11 items-center rounded bg-blue-deep px-4 text-sm font-medium text-white transition-colors hover:bg-blue"
        >
          Enquire
        </Link>
        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center text-silver lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-6" aria-hidden="true">
            <span
              className={
                "absolute left-0 h-px w-6 bg-current transition-transform duration-300 " +
                (open ? "top-1.5 rotate-45" : "top-0")
              }
            />
            <span
              className={
                "absolute left-0 h-px w-6 bg-current transition-transform duration-300 " +
                (open ? "top-1.5 -rotate-45" : "top-3")
              }
            />
          </span>
        </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-x-0 top-[5rem] h-[calc(100dvh-5rem)] z-40 overflow-y-auto border-t border-white/[0.06] bg-midnight lg:hidden"
      >
        <nav aria-label="Mobile" className="container-x flex flex-col py-6">
          {[...nav, { href: "/contact", label: "Contact" }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={
                "display border-b border-white/[0.06] py-5 text-2xl font-medium " +
                (isActive(item.href) ? "!text-electric-soft" : "")
              }
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-8 rounded bg-blue-deep px-5 py-4 text-center text-sm font-semibold text-white hover:bg-blue"
          >
            Make an enquiry
          </Link>
        </nav>
      </div>
    </header>
  );
}
