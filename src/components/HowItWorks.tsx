import { motion } from "framer-motion";
import { STEPS } from "../lib/content";
import { riseIn, stagger, viewport } from "../lib/motion";

export function HowItWorks() {
  return (
    <section className="section how" id="how">
      <div className="shell">
        <motion.div
          className="sec-head"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.span className="eyebrow" variants={riseIn}>
            How it works
          </motion.span>
          <motion.h2 className="sec-head__title h-display" variants={riseIn}>
            Four steps. Zero{" "}
            <span className="grad-text">pixel-pushing.</span>
          </motion.h2>
        </motion.div>

        <motion.ol
          className="how__grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {STEPS.map((step) => (
            <motion.li className="how__step card" variants={riseIn} key={step.no}>
              <span className="how__no">{step.no}</span>
              <h3 className="how__title">{step.title}</h3>
              <p className="how__body">{step.body}</p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
