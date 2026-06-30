import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";

const R = 54;
const C = 2 * Math.PI * R;

/**
 * HELIOS-style boot sequence: a ring that breathes out and in while a counter
 * fills 0 → 100, then the whole overlay lifts to reveal the page.
 */
export function Intro() {
  const reduced = usePrefersReducedMotion();
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduced) {
      setDone(true);
      return;
    }
    document.body.style.overflow = "hidden";

    const DURATION = 2000;
    let raf = 0;
    let start: number | null = null;
    const tick = (t: number) => {
      if (start === null) start = t;
      const p = Math.min((t - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setPct(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else raf = requestAnimationFrame(() => setTimeout(() => setDone(true), 280) as unknown as number);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, [reduced]);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  if (reduced) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="intro__stage">
            {/* rings that expand outward and fade — the "원이 퍼지는" motion */}
            <span className="intro__pulse" />
            <span className="intro__pulse intro__pulse--2" />

            {/* the ring itself breathes out and in */}
            <motion.svg
              className="intro__ring"
              width="150"
              height="150"
              viewBox="0 0 140 140"
              animate={{ scale: [0.9, 1.05, 0.9] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <circle cx="70" cy="70" r={R} className="intro__track" />
              <circle
                cx="70"
                cy="70"
                r={R}
                className="intro__prog"
                transform="rotate(-90 70 70)"
                style={{ strokeDasharray: C, strokeDashoffset: C * (1 - pct / 100) }}
              />
            </motion.svg>

            <div className="intro__pct">
              {pct}
              <span>%</span>
            </div>
          </div>

          <div className="intro__label">Initialising FACET</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
