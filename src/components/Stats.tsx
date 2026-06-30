import { motion } from "framer-motion";
import { STATS } from "../lib/content";
import { riseIn, stagger, viewport } from "../lib/motion";
import { Counter } from "./Counter";

export function Stats() {
  return (
    <section className="section stats-sec">
      <motion.div
        className="shell stats"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
      >
        {STATS.map((s) => (
          <motion.div className="stat" variants={riseIn} key={s.label}>
            <div className="stat__num h-display grad-text">
              <Counter value={s.value} suffix={s.suffix} />
            </div>
            <div className="stat__label">{s.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
