import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../lib/language";
import {
  SEARCH_TRIGGER_ID,
  getOverlayServerState,
  getOverlayState,
  subscribeOverlay,
} from "../lib/search-overlay";
import { SearchTrigger } from "./SearchOverlay";

/**
 * V3.2 header/nav pass: one white row on desktop (logo | four links |
 * Search + Call 911), sticky logo + Menu bar below 1024px with an
 * expandable panel, and one fixed Call 911 on phones.
 */
export function SiteHeader() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const searchOpen = useSyncExternalStore(
    subscribeOverlay,
    () => getOverlayState().open,
    () => getOverlayServerState().open,
  );
  const menuRef = useRef<HTMLButtonElement>(null);
  const center = [
    { to: "/services", label: t("Services", "Serbisyo") },
    { to: "/government/barangays", label: t("Barangays", "Mga barangay") },
    { to: "/pondo", label: t("Funds & Projects", "Pondo at Proyekto") },
    { to: "/explore", label: t("Explore", "Kilalanin") },
  ] as const;
  const panel = [
    ...center,
    { to: "/government/officials", label: t("Officials", "Mga opisyal") },
    { to: "/emergency", label: t("Hotlines", "Mga hotline") },
    { to: "/about", label: t("About", "Tungkol dito") },
  ] as const;
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); menuRef.current?.focus({ preventScroll: true }); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open ]);
  return (
    <header className={mounted ? "v33-header v33-js" : "v33-header"}>
      <div className="fg-wrap v33-bar">
        <Link className="v33-logo" to="/" aria-label="BetterKabugao home">
          <img src="/brand/betterkabugao-logo.svg" alt="" width="469" height="160" />
        </Link>
        <nav className="v33-center" aria-label={t("Main", "Pangunahin")}>
          {center.map((i) => <Link to={i.to} key={i.to}>{i.label}</Link>)}
        </nav>
        <div className="v33-actions">
          <SearchTrigger id={SEARCH_TRIGGER_ID} className="v33-search" ariaLabel={t("Search", "Hanapin")}>
            <span>{t("Search", "Hanapin")}</span>
          </SearchTrigger>
          <a className="v33-call" href="tel:911">{t("Call 911", "Tumawag 911")}</a>
        </div>
        <button
          ref={menuRef}
          type="button"
          className="v33-menu-btn"
          aria-expanded={open}
          aria-controls="v33-main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? t("Close menu", "Isara") : t("Menu", "Menu")} <span aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>
      </div>
      <nav
        id="v33-main-nav"
        className={open ? "v33-panel v33-panel--open" : "v33-panel"}
        aria-label={t("Menu", "Menu")}
      >
        <div className="fg-wrap v33-panel-in">
          <SearchTrigger
            className="v33-panel-search"
            ariaLabel={t("Search", "Hanapin")}
            onActivate={() => setOpen(false)}
          >
            <span>{t("Search", "Hanapin")}</span>
          </SearchTrigger>
          {panel.map((i) => (
            <Link to={i.to} key={i.to} onClick={() => setOpen(false)}>{i.label}</Link>
          ))}
          <span className="v33-lang" role="group" aria-label="Language / Wika">
            <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
            <button type="button" aria-pressed={lang === "fil"} onClick={() => setLang("fil")}>FIL</button>
          </span>
        </div>
      </nav>
      {!open && !searchOpen && (
        <a className="v33-call911" href="tel:911">{t("Call 911", "Tumawag 911")}</a>
      )}
    </header>
  );
}
