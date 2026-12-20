import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Scroll handling for SPA navigation (QA P2: search → /services#birth-certificate
 * landed at the page top, the decision section far below the fold).
 *
 * - Hash target present (search/router link, in-page anchor, back/forward to a
 *   hash URL, or a direct deep-link load): scroll to that element after the
 *   new route has rendered. On in-app navigation focus moves to the target
 *   too, so keyboard / screen-reader users land where sighted users do; on
 *   first load focus is left alone, matching native anchor behaviour.
 * - New page without a hash (PUSH/REPLACE): start at the top, like a normal
 *   page load.
 * - Back/forward without a hash (POP): do nothing — the browser restores the
 *   previous scroll position itself.
 */
export function ScrollManager() {
  const { pathname, hash, search, key } = useLocation();
  const navigationType = useNavigationType();
  const firstRender = useRef(true);
  const previous = useRef<{ pathname: string; hash: string; search: string; key: string } | null>(null);

  useEffect(() => {
    const isFirst = firstRender.current;
    firstRender.current = false;
    const prev = previous.current;
    previous.current = { pathname, hash, search, key };

    // Only pathname/hash changes move the page; a search-string change
    // (e.g. /search?q=…) must not yank the reader around. Re-clicking a
    // link to the exact current URL (same path/hash/search, new key)
    // still counts as navigation and scrolls.
    if (
      !isFirst &&
      prev &&
      prev.pathname === pathname &&
      prev.hash === hash &&
      prev.search !== search
    ) {
      return;
    }

    let raf1 = 0;
    let raf2 = 0;
    // Two frames: the route change commits, then layout settles, then we
    // measure/scroll — scrolling in the same frame as the render can target
    // the outgoing page's layout.
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        if (hash) {
          let id = hash.slice(1);
          try {
            id = decodeURIComponent(id);
          } catch {
            // Malformed escape in the hash: fall back to the raw id.
          }
          const target = document.getElementById(id);
          if (!target) return;
          const reduced =
            typeof window.matchMedia === "function" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          target.scrollIntoView({
            behavior: isFirst || reduced ? "auto" : "smooth",
            block: "start",
          });
          if (!isFirst) {
            if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
            target.focus({ preventScroll: true });
          }
          return;
        }
        if (!isFirst && navigationType !== "POP") {
          window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        }
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
    // `key` is a dependency so back/forward to the same pathname+hash still
    // re-runs and lands on the target.
  }, [pathname, hash, search, key, navigationType]);

  return null;
}
