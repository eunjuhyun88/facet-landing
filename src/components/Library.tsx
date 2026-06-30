import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { LIBRARY } from "../lib/content";
import { riseIn, stagger, viewport } from "../lib/motion";
import { useIsTouch } from "../hooks/useMediaQuery";

function TiltCard({ item }: { item: (typeof LIBRARY)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouch();

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), {
    stiffness: 200,
    damping: 18,
  });
  const ry = useSpring(useTransform(mx, [0, 1], [-9, 9]), {
    stiffness: 200,
    damping: 18,
  });

  function onMove(e: React.PointerEvent) {
    if (isTouch || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  }
  function onLeave() {
    mx.set(0.5);
    my.set(0.5);
  }

  return (
    <motion.div className="lib__card-wrap" variants={riseIn}>
      <motion.article
        ref={ref}
        className="lib__card card"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={
          isTouch
            ? undefined
            : { rotateX: rx, rotateY: ry, transformPerspective: 900 }
        }
      >
        <span className="lib__chip" style={{ color: item.accent }}>
          <span className="lib__chip-dot" style={{ background: item.accent }} />
          {item.tag}
        </span>
        <div
          className="lib__viz"
          style={{
            background: `radial-gradient(120% 120% at 30% 20%, ${item.accent}33, transparent 60%)`,
          }}
        >
          <span className="lib__viz-shape" style={{ borderColor: item.accent }} />
        </div>
        <h3 className="lib__title">{item.title}</h3>
        <p className="lib__desc">{item.desc}</p>
        <span className="lib__open">
          Copy prompt
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
            <path
              d="M3 8h9M8 3l5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </motion.article>
    </motion.div>
  );
}

export function Library() {
  return (
    <section className="section lib" id="library">
      <div className="shell">
        <motion.div
          className="sec-head sec-head--row"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <div>
            <motion.span className="eyebrow" variants={riseIn}>
              The library
            </motion.span>
            <motion.h2 className="sec-head__title h-display" variants={riseIn}>
              Proven frameworks,{" "}
              <span className="grad-text">ready to adapt.</span>
            </motion.h2>
          </div>
          <motion.p className="sec-head__aside" variants={riseIn}>
            Every entry is a complete, responsive 3D building block — not a
            snippet. Copy the prompt, get the scene 1:1.
          </motion.p>
        </motion.div>

        <motion.div
          className="lib__grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {LIBRARY.map((item) => (
            <TiltCard item={item} key={item.title} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
