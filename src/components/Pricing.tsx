import { motion } from "framer-motion";
import { PRICING } from "../lib/content";
import { riseIn, stagger, viewport } from "../lib/motion";

export function Pricing() {
  return (
    <section className="section pricing" id="pricing">
      <div className="shell">
        <motion.div
          className="sec-head sec-head--center"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.span className="eyebrow" variants={riseIn}>
            Pricing
          </motion.span>
          <motion.h2 className="sec-head__title h-display" variants={riseIn}>
            Stop renting days.{" "}
            <span className="grad-text">Own the shortcut.</span>
          </motion.h2>
        </motion.div>

        <motion.div
          className="pricing__grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {PRICING.map((plan) => (
            <motion.div
              className={`pricing__card card ${plan.featured ? "is-featured" : ""}`}
              variants={riseIn}
              key={plan.name}
            >
              {plan.featured && <span className="pricing__badge">Most popular</span>}
              <h3 className="pricing__name">{plan.name}</h3>
              <div className="pricing__price">
                <span className="pricing__amount h-display">{plan.price}</span>
                <span className="pricing__cadence">{plan.cadence}</span>
              </div>
              <ul className="pricing__features">
                {plan.features.map((f) => (
                  <li key={f}>
                    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                      <path
                        d="M3 8.5l3.2 3.2L13 5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                className={`btn ${plan.featured ? "btn-primary" : "btn-ghost"} pricing__cta`}
                href="#top"
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
