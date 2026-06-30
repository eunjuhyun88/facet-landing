export const NAV = [
  { label: "Library", href: "#library" },
  { label: "How it works", href: "#how" },
  { label: "Why FACET", href: "#why" },
  { label: "Pricing", href: "#pricing" },
] as const;

export const STATS = [
  { value: 240, suffix: "+", label: "Production-ready prompts" },
  { value: 99, suffix: "%", label: "AI noise filtered out" },
  { value: 12, suffix: "s", label: "From prompt to 3D scene" },
  { value: 60, suffix: "fps", label: "On mid-range phones" },
] as const;

/** The pain — straight from the brief: the manual mobile-3D grind. */
export const GRIND = [
  "Recalculating 3D scene scale for every screen by hand",
  "Wiring up breakpoints, then re-wiring them when design shifts",
  "Reimplementing touch + gesture events from scratch",
  "Babysitting performance so phones don't thermal-throttle",
] as const;

export const STEPS = [
  {
    no: "01",
    title: "Log into the library",
    body: "One account unlocks every framework — 3D scenes, scroll choreography, premium layouts.",
  },
  {
    no: "02",
    title: "Copy a refined prompt",
    body: "Think of it as a strict filter that cuts 99% of useless AI output before it ever reaches you.",
  },
  {
    no: "03",
    title: "Get the framework 1:1",
    body: "A working 3D scene or interaction lands in your editor — responsive and performant out of the gate.",
  },
  {
    no: "04",
    title: "Refine to your context",
    body: "Swap copy, colours and geometry. No more days lost to aimless prompt tweaking.",
  },
] as const;

export const LIBRARY = [
  {
    tag: "HERO / 3D",
    title: "Faceted Crystal Hero",
    desc: "Transmission-glass centerpiece with pointer parallax and an adaptive quality ladder.",
    accent: "var(--violet)",
  },
  {
    tag: "SCROLL",
    title: "Pinned Scene Sequence",
    desc: "Scroll-scrubbed camera moves that degrade gracefully to fades on low-power devices.",
    accent: "var(--cyan)",
  },
  {
    tag: "PARTICLES",
    title: "GPU Particle Field",
    desc: "Instanced points with a density that scales to the device — never a dropped frame.",
    accent: "var(--magenta)",
  },
  {
    tag: "LAYOUT",
    title: "Editorial Grid System",
    desc: "Fluid type and intrinsic grids that reflow from 8K displays down to a 320px phone.",
    accent: "var(--violet)",
  },
  {
    tag: "MOTION",
    title: "Scroll Choreography",
    desc: "Reveal, stagger and parallax primitives wired to a single smooth-scroll engine.",
    accent: "var(--cyan)",
  },
  {
    tag: "SHADER",
    title: "Iridescent Material Kit",
    desc: "Hand-tuned PBR + thin-film shaders that read as premium without melting the GPU.",
    accent: "var(--magenta)",
  },
] as const;

export const WHY = [
  {
    title: "Mobile-first, not mobile-maybe",
    body: "Every framework ships with an adaptive quality ladder — DPR caps, particle budgets and touch input baked in. Phones stay cool and fluid.",
  },
  {
    title: "A rigid engineering frame",
    body: "You start from a proven 3D scene and premium layout that already work. The prompt only adapts the flawless base to your context.",
  },
  {
    title: "Refusenik of AI garbage",
    body: "Each prompt is a strict filter. It strips the 99% of slop so what reaches your editor is clean, lightweight and shippable.",
  },
] as const;

export const PRICING = [
  {
    name: "Solo",
    price: "$0",
    cadence: "to browse",
    features: ["Preview every framework", "3 prompt copies / month", "Community Discord"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Studio",
    price: "$29",
    cadence: "/ month",
    features: [
      "Unlimited prompt copies",
      "Full 3D + motion library",
      "Adaptive mobile presets",
      "New drops every week",
    ],
    cta: "Get the library",
    featured: true,
  },
  {
    name: "Team",
    price: "Let's talk",
    cadence: "for agencies",
    features: ["Seats for your whole team", "Private framework requests", "1:1 integration support"],
    cta: "Book a call",
    featured: false,
  },
] as const;
