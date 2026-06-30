const ITEMS = [
  "THREE.JS",
  "REACT",
  "WEBGL",
  "GSAP",
  "SHADERS",
  "RESPONSIVE",
  "60FPS",
  "TOUCH-READY",
];

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span className="marquee__item" key={i}>
            {item}
            <span className="marquee__dot" />
          </span>
        ))}
      </div>
    </div>
  );
}
