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
      <div className="container-x flex h-[4.75rem] items-center lg:h-[5.25rem] justify-between">
        <Link href="/" aria-label="Vector Dynamics Aeroworks home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={
                "relative text-[0.84rem] tracking-wide transition-colors hover:text-silver " +
                (isActive(item.href)
                  ? "text-silver after:absolute after:-bottom-[1.6rem] after:left-0 after:h-px after:w-full after:bg-electric"
                  : "text-muted")
              }
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="border border-white/15 px-4 py-2 text-[0.8rem] font-medium tracking-wide text-silver transition-colors hover:border-electric hover:bg-electric/10"
          >
            Make an enquiry
          </Link>
        </nav>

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

      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-x-0 top-[4.75rem] h-[calc(100dvh-4.75rem)] z-40 overflow-y-auto border-t border-white/[0.06] bg-midnight lg:hidden"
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
