import { useEffect, useState } from "react";

/**
 * Tiny matchMedia hook so we can respond to viewport changes at runtime.
 * Tailwind's responsive classes alone cannot clamp the inline max-width/max-height
 * set in App.jsx (inline styles win over stylesheets), so we mirror the same
 * `max-md` breakpoint (below Tailwind's 768px `md`) here in JS.
 *
 * @param {string} query - CSS media query string, e.g. "(max-width: 767px)"
 * @returns {boolean} true when the media query currently matches
 */
export default function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return undefined;

    const mql = window.matchMedia(query);
    const handler = (event) => setMatches(event.matches);

    setMatches(mql.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, [query]);

  return matches;
}