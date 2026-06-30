import { motion } from "framer-motion";
import { riseIn, stagger, viewport } from "../lib/motion";

export function CTA() {
  return (
    <section className="section cta">
      <motion.div
        className="shell cta__inner"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
      >
        <div className="cta__glow" aria-hidden="true" />
        <motion.h2 className="cta__title h-display" variants={riseIn}>
          Your next 3D site is{" "}
          <span className="grad-text">one prompt away.</span>
        </motion.h2>
        <motion.p className="cta__lead lead" variants={riseIn}>
          Skip the weeks of breakpoint babysitting. Copy a framework, refine the
          details, ship something that looks impossible.
        </motion.p>
        <motion.div className="cta__actions" variants={riseIn}>
          <a className="btn btn-primary" href="#pricing">
            Get the library
          </a>
          <a className="btn btn-ghost" href="#library">
            Browse frameworks
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
