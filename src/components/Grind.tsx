import { motion } from "framer-motion";
import { GRIND } from "../lib/content";
import { riseIn, stagger, viewport } from "../lib/motion";

export function Grind() {
  return (
    <section className="section grind" id="why">
      <div className="shell grind__grid">
        <motion.div
          className="grind__intro"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.span className="eyebrow" variants={riseIn}>
            The grind we killed
          </motion.span>
          <motion.h2 className="grind__title h-display" variants={riseIn}>
            Mobile responsiveness used to eat{" "}
            <span className="grad-text">half your timeline.</span>
          </motion.h2>
          <motion.p className="lead" variants={riseIn}>
            Adapting a complex interactive site for phones was a nightmare of
            manual recalculation. FACET deletes the grind — the framework arrives
            already responsive, already performant.
          </motion.p>
        </motion.div>

        <motion.ul
          className="grind__list"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {GRIND.map((item, i) => (
            <motion.li className="grind__item" variants={riseIn} key={item}>
              <span className="grind__no">{String(i + 1).padStart(2, "0")}</span>
              <span className="grind__text">{item}</span>
              <span className="grind__strike" />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
