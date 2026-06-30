import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Experience } from "../three/Experience";
import { CanvasErrorBoundary } from "../three/CanvasErrorBoundary";
import { maskUp, stagger } from "../lib/motion";

const HEADLINE = ["Ship cinematic", "3D websites from", "a single prompt."];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(true);

  // park the render loop once the hero scrolls away
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const canvasOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const canvasScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section className="hero" id="top" ref={ref}>
      <motion.div
        className="hero__canvas"
        style={{ opacity: canvasOpacity, scale: canvasScale }}
      >
        <CanvasErrorBoundary fallback={<div className="hero__canvas-fallback" />}>
          <Experience active={active} />
        </CanvasErrorBoundary>
        <div className="hero__glow" />
      </motion.div>

      <div className="hero__pulses" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <motion.div
        className="hero__content shell"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          The 3D prompt library
        </motion.span>

        <motion.h1
          className="hero__title h-display"
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          {HEADLINE.map((line, i) => (
            <span className="hero__line" key={line}>
              <motion.span
                className="hero__line-inner"
                variants={maskUp}
                style={{ transitionDelay: `${i * 0.05}s` }}
              >
                {i === 2 ? <span className="grad-text">{line}</span> : line}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          className="hero__lead lead"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          Battle-tested prompts hand you a production-grade 3D scene, motion and a
          responsive layout — 1:1, in seconds. Stop pixel-pushing breakpoints.
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.8 }}
        >
          <a className="btn btn-primary" href="#pricing">
            Get the library
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path
                d="M3 8h9M8 3l5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a className="btn btn-ghost" href="#library">
            Explore frameworks
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        style={{ opacity: contentOpacity }}
      >
        <span>Scroll</span>
        <span className="hero__scroll-line" />
      </motion.div>
    </section>
  );
}
