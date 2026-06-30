import { motion } from "framer-motion";
import { WHY } from "../lib/content";
import { riseIn, stagger, viewport } from "../lib/motion";

export function Why() {
  return (
    <section className="section why">
      <div className="shell">
        <motion.div
          className="sec-head"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.span className="eyebrow" variants={riseIn}>
            Why it stays fast
          </motion.span>
          <motion.h2 className="sec-head__title h-display" variants={riseIn}>
            A rigid engineering frame,{" "}
            <span className="grad-text">so the AI can't drift.</span>
          </motion.h2>
        </motion.div>

        <motion.div
          className="why__grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {WHY.map((w, i) => (
            <motion.div className="why__item" variants={riseIn} key={w.title}>
              <span className="why__index">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="why__title">{w.title}</h3>
              <p className="why__body">{w.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
