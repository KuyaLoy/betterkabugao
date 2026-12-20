import { Link } from "react-router-dom";
import { siteContent } from "../app/site-content";
import { useLanguage } from "../lib/language";

/** V3.2 footer pass: navy, inverse lockup, three columns, one disclaimer. */
export function SiteFooter() {
  const { t } = useLanguage();
  const { links, developer } = siteContent;
  return (
    <footer className="v33-footer">
      <div className="fg-wrap v33-footer-in">
        <div className="v33-footer-brand">
          <Link className="v33-footer-logo" to="/" aria-label="BetterKabugao home">
            <img src="/brand/betterkabugao-logo-inverse.svg" alt="" width="469" height="160" />
          </Link>
          <p>{t(
            "An independent, volunteer-run civic project. Not the official website of the Municipality of Kabugao.",
            "Isang independent, volunteer-run na civic project. Hindi official website ng Munisipyo ng Kabugao.",
          )}</p>
        </div>
        <nav aria-label={t("Find information", "Hanapin ang impormasyon")}>
          <p className="v33-footer-head">{t("Find information", "Hanapin ang impormasyon")}</p>
          <Link to="/services">{t("Services", "Serbisyo")}</Link>
          <Link to="/government/barangays">{t("Barangays", "Mga barangay")}</Link>
          <Link to="/government/officials">{t("Officials", "Mga opisyal")}</Link>
          <Link to="/pondo">{t("Funds & Projects", "Pondo at Proyekto")}</Link>
          <Link to="/explore">{t("Explore", "Kilalanin")}</Link>
          <Link to="/emergency">{t("Hotlines", "Mga hotline")}</Link>
        </nav>
        <nav aria-label={t("About this project", "Tungkol sa proyektong ito")}>
          <p className="v33-footer-head">{t("About this project", "Tungkol sa proyektong ito")}</p>
          <Link to="/about">{t("About & Sources", "Tungkol dito at mga source")}</Link>
          <a href={links.repository} target="_blank" rel="noreferrer">GitHub</a>
          <a href={links.directory} target="_blank" rel="noreferrer">BetterLGU Directory</a>
          <Link to="/sitemap">Sitemap</Link>
        </nav>
      </div>
      <div className="fg-wrap v33-credit">
        {t("Built by", "Ginawa ni")} {developer.name} · {siteContent.license} · {t("Part of the BetterGov.ph volunteer network", "Bahagi ng BetterGov.ph volunteer network")}
      </div>
    </footer>
  );
}
