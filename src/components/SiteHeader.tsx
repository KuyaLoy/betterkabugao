import { useEffect, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { SEARCH_TRIGGER_ID, getOverlayState, subscribeOverlay } from "../lib/search-overlay";
import { SearchTrigger } from "./SearchOverlay";

/**
 * Site header for the "Kabugao in View" design.
 *
 * Two states from one component:
 * - On the homepage it sits *over* the photo hero, transparent, so the image
 *   runs to the top of the viewport (`--over`).
 * - Everywhere else it is a solid navy bar, sticky (`--solid`).
 *
 * Both surfaces are dark, so the header always uses the inverse (light) logo —
 * the real repository asset, never an HTML wordmark. The emergency action and
 * the search trigger are present on every page; the four task links collapse
 * behind a disclosure button on narrow screens.
 */
const NAV = [
  { to: "/services", label: "Services" },
  { to: "/government/barangays", label: "Barangays" },
  { to: "/government/officials", label: "Officials" },
  { to: "/explore", label: "Explore" },
  { to: "/emergency", label: "Hotlines" },
  { to: "/about", label: "About" },
] as const;

export function SiteHeader() {
  const { pathname } = useLocation();
  const over = pathname === "/";
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const burger = useRef<HTMLButtonElement | null>(null);

  // Escape closes the disclosure and returns focus to the button.
  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        burger.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Crossing to desktop must not leave the mobile disclosure open beside the
  // desktop nav. The CSS also hides it above 900px, but this drops the stale
  // open state so returning to mobile starts closed.
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(min-width: 901px)");
    function onChange() {
      if (mq.matches) setOpen(false);
    }
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Opening the search overlay by ANY route (/, Ctrl/Cmd+K, header or hero
  // trigger) must collapse the mobile menu. Driven from the overlay store rather
  // than each trigger, so no open path is missed. setState lives in the store
  // callback, not the effect body, so it does not trip set-state-in-effect.
  useEffect(() => subscribeOverlay(() => {
    if (getOverlayState().open) setOpen(false);
  }), []);

  return (
    <header className={over ? "mast mast--over" : "mast mast--solid"}>
      <div className="shell mast__inner">
        <Link className="mast__home" to="/" aria-label="BetterKabugao.org home" onClick={() => setOpen(false)}>
          {/* Full wordmark on wider screens; the symbol-only mark on phones so it
              stays legible beside Search, 911 and Menu. The link's aria-label is
              the single accessible name, so both images are decorative. */}
          <img
            className="mast__logo"
            src="/brand/betterkabugao-logo-inverse.svg"
            alt=""
            width="469"
            height="160"
          />
          <img
            className="mast__mark"
            src="/brand/betterkabugao-mark-inverse.svg"
            alt=""
            width="160"
            height="160"
          />
        </Link>

        <nav className="mast__nav" aria-label="Primary">
          {NAV.map((item) => (
            <Link className="mast__link" to={item.to} key={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mast__actions">
          <SearchTrigger id={SEARCH_TRIGGER_ID} className="mast__search" ariaLabel="Search" onActivate={() => setOpen(false)}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M10 2a8 8 0 1 1-4.9 14.3l-3.4 3.4-1.4-1.4 3.4-3.4A8 8 0 0 1 10 2Zm0 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z" />
            </svg>
            <span className="mast__search-label">Search</span>
          </SearchTrigger>

          <Link
            className="mast__emerg"
            to="/emergency"
            aria-label="Emergency 911 and local hotlines"
            onClick={() => setOpen(false)}
          >
            <span className="mast__emerg-dot" aria-hidden="true" />
            <span className="mast__emerg-long">Emergency </span>911
          </Link>

          <button
            ref={burger}
            type="button"
            className="mast__burger"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="mast__burger-icon" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile disclosure: same task links, one per row. `inert` when closed so
          the hidden links are never keyboard-focusable during the fade; the
          slide/opacity transition lives in the stylesheet. */}
      <nav
        id={menuId}
        className={open ? "mast__menu mast__menu--open" : "mast__menu"}
        aria-label="Menu"
        inert={!open}
      >
        {NAV.map((item) => (
          <Link className="mast__menu-link" to={item.to} key={item.to} onClick={() => setOpen(false)}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
