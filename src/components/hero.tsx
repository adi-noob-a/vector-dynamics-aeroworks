"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink, VectorLine } from "./ui";

export function HeroCopy() {
  const reduce = useReducedMotion();
  const item = (d: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0.01 : 0.6, ease: [0.2, 0.7, 0.2, 1] as const, delay: reduce ? 0 : d },
  });
  return (
    <div className="container-x relative flex min-h-[calc(100svh-5rem)] flex-col justify-center pt-16 pb-12 md:py-28 lg:min-h-[calc(100svh-6rem)] lg:pb-48">
      <motion.div {...item(0)}>
        <VectorLine long className="mb-6 !w-40" />
      </motion.div>
      <motion.p className="eyebrow" {...item(0.05)}>
        Indian aerospace propulsion · Ranchi, India
      </motion.p>
      <motion.h1
        className="display mt-7 max-w-[15ch] text-[2.5rem] leading-[1.02] font-medium tracking-[-0.035em] sm:text-6xl lg:text-[5.5rem]"
        {...item(0.15)}
      >
        Powering India&rsquo;s Next Generation of Unmanned Flight.
      </motion.h1>
      <motion.p className="mt-8 max-w-xl text-lg leading-[1.55] text-titanium md:text-xl" {...item(0.25)}>
        Developing indigenous propulsion technologies and engine control systems for the future of aerospace.
      </motion.p>
      <motion.div className="mt-12 flex flex-col gap-4 sm:flex-row" {...item(0.35)}>
        <ButtonLink href="/engines">Explore our engines</ButtonLink>
        <ButtonLink href="/contact" variant="ghost">
          Make an enquiry
        </ButtonLink>
      </motion.div>
    </div>
  );
}
