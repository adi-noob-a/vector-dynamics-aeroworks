"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "./ui";
import type { ReactNode } from "react";

export function HeroCopy({ disc }: { disc: ReactNode }) {
  const reduce = useReducedMotion();
  const item = (d: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0.01 : 1, ease: [0.22, 1, 0.36, 1] as const, delay: reduce ? 0 : d },
  });
  return (
    <>
      <motion.div
        className="pointer-events-none absolute top-1/2 right-[-38%] w-[120vw] max-w-[60rem] -translate-y-1/2 sm:right-[-30%] lg:right-[-12%] lg:w-[58vw]"
        initial={{ opacity: 0, scale: reduce ? 1 : 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduce ? 0.01 : 1.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="opacity-30 lg:opacity-100">{disc}</div>
      </motion.div>
      <div className="container-x relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-center py-24">
        <motion.p className="eyebrow" {...item(0.1)}>
          Indian aerospace propulsion · Ranchi, India
        </motion.p>
        <motion.h1
          className="display mt-7 max-w-[15ch] text-[2.6rem] leading-[1.02] font-medium sm:text-6xl lg:text-[5.2rem]"
          {...item(0.2)}
        >
          Powering India&rsquo;s Next Generation of Unmanned Flight.
        </motion.h1>
        <motion.p className="mt-8 max-w-xl text-lg leading-relaxed text-titanium md:text-xl" {...item(0.35)}>
          Developing indigenous propulsion technologies and engine control systems for the future of aerospace.
        </motion.p>
        <motion.div className="mt-12 flex flex-col gap-4 sm:flex-row" {...item(0.5)}>
          <ButtonLink href="/engines">Explore our engines</ButtonLink>
          <ButtonLink href="/contact" variant="ghost">
            Make an enquiry
          </ButtonLink>
        </motion.div>
      </div>
    </>
  );
}
