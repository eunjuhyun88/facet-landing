import type { Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Container that staggers its children into view. */
export const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.04 },
  },
};

/** Default child reveal — rises and fades. */
export const riseIn: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

/** Subtle fade for large blocks. */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1, ease: EASE } },
};

/** Word/line mask reveal for headlines. */
export const maskUp: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
};

/** Shared whileInView viewport config. */
export const viewport = { once: true, amount: 0.3 } as const;
