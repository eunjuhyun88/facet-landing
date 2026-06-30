import { NAV } from "../lib/content";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <div className="footer__brand">
          <Logo />
          <p className="footer__tag">
            The 3D prompt library. Cinematic, responsive, shipped.
          </p>
        </div>

        <nav className="footer__links" aria-label="Footer">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a href="#top">Back to top ↑</a>
        </nav>
      </div>

      <div className="shell footer__base">
        <span>© {new Date().getFullYear()} FACET</span>
        <span className="footer__mono">Built with Three.js · React · motion</span>
      </div>
    </footer>
  );
}
