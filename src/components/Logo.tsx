export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={`logo ${className ?? ""}`} aria-label="FACET — home">
      <svg width="26" height="26" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8B7BFF" />
            <stop offset="0.55" stopColor="#5EE7D6" />
            <stop offset="1" stopColor="#FF5C9A" />
          </linearGradient>
        </defs>
        <path d="M32 6 16 26l16 32 16-32L32 6z" fill="url(#lg)" />
        <path d="M32 6 16 26h32L32 6z" fill="#fff" fillOpacity="0.22" />
        <path d="M32 6v52" stroke="#fff" strokeOpacity="0.3" strokeWidth="1.4" />
      </svg>
      <span>FACET</span>
    </a>
  );
}
