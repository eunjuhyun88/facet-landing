import { useEffect, useState } from "react";

/** SSR-safe media-query hook. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

/** True on phone-sized viewports. Drives 3D quality + layout. */
export const useIsMobile = () => useMediaQuery("(max-width: 768px)");

/** True when the user asked the OS to minimise motion. */
export const usePrefersReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)");

/** Coarse pointer (touch) devices — used to disable hover-only flourishes. */
export const useIsTouch = () => useMediaQuery("(pointer: coarse)");
