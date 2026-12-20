import { Link } from "react-router-dom";
import { useLanguage } from "../lib/language";
import { SEARCH_TRIGGER_ID } from "../lib/search-overlay";
import { SearchTrigger } from "./SearchOverlay";

/**
 * Quiet Field Guide header: wordmark, independent note (visible on mobile
 * too), EN/FIL switch, search, and ONE Emergency 911 (tel:911) action.
 * The brand mark geometry is untouched; the wordmark lockup sits beside it.
 */
export function SiteHeader() {
  const { lang, setLang, t } = useLanguage();
  const nav = [
    { to: "/services", label: t("Services", "Serbisyo") },
    { to: "/pondo", label: t("Funds & projects", "Pondo at proyekto") },
    { to: "/government/barangays", label: t("Barangays", "Mga barangay") },
    { to: "/government/officials", label: t("Officials", "Mga opisyal") },
    { to: "/explore", label: t("Explore Kabugao", "Kilalanin ang Kabugao") },
    { to: "/emergency", label: t("Essential contacts", "Mahahalagang numero") },
    { to: "/about", label: t("About", "Tungkol dito") },
  ] as const;

  return (
    <header className="fg-header">
      <div className="fg-wrap fg-header-in">
        <Link className="fg-wordmark" to="/" aria-label="BetterKabugao home">
          <img src="/brand/betterkabugao-mark.svg" alt="" width="34" height="34" />
          <span>
            Better<span className="fg-wordmark__accent">Kabugao</span>
          </span>
        </Link>
        <p className="fg-independent">
          {t(
            "Independent and community-run. Not the official website of the Municipality of Kabugao.",
            "Independent at community-run. Hindi ito ang official website ng Munisipyo ng Kabugao.",
          )}
        </p>
        <div className="fg-header-actions">
          <SearchTrigger id={SEARCH_TRIGGER_ID} className="fg-header-search" ariaLabel={t("Search", "Hanapin")}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M10 2a8 8 0 1 1-4.9 14.3l-3.4 3.4-1.4-1.4 3.4-3.4A8 8 0 0 1 10 2Zm0 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z" />
            </svg>
            <span>{t("Search", "Hanapin")}</span>
          </SearchTrigger>
          <div className="fg-lang" role="group" aria-label="Language / Wika">
            <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
              EN
            </button>
            <button type="button" aria-pressed={lang === "fil"} onClick={() => setLang("fil")}>
              FIL
            </button>
          </div>
          <a className="fg-emergency" href="tel:911">
            Emergency 911
          </a>
        </div>
      </div>
      <nav className="fg-nav" aria-label={t("Main", "Pangunahin")}>
        <div className="fg-wrap fg-nav-in">
          {nav.map((item) => (
            <Link to={item.to} key={item.to}>
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
