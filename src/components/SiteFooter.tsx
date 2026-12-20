import { Link } from "react-router-dom";
import { siteContent } from "../app/site-content";
import { useLanguage } from "../lib/language";

/** V3.2 shared footer: lockup, one disclaimer, two link groups, quiet credit. */
export function SiteFooter() {
  const { t } = useLanguage();
  const { links, developer } = siteContent;
  return (
    <footer className="fg-footer v32-footer">
      <div className="fg-wrap v32-footer-in">
        <div className="v32-footer-brand">
          <Link className="v31-logo" to="/" aria-label="BetterKabugao home">
            <img src="/brand/betterkabugao-logo.svg" alt="" width="469" height="160" />
          </Link>
          <p>{t("Independent and community-run — not the official website of the Municipality of Kabugao.", "Independent at community-run — hindi official website ng Munisipyo ng Kabugao.")}</p>
        </div>
        <nav aria-label={t("Find information", "Hanapin ang impormasyon")}>
          <p className="v32-footer-head">{t("Find information", "Hanapin ang impormasyon")}</p>
          <Link to="/services">{t("Services", "Serbisyo")}</Link>
          <Link to="/government/barangays">{t("Barangays", "Mga barangay")}</Link>
          <Link to="/pondo">{t("Funds & Projects", "Pondo at Proyekto")}</Link>
          <Link to="/explore">{t("Explore Kabugao", "Kilalanin ang Kabugao")}</Link>
          <Link to="/emergency">{t("Hotlines", "Mga hotline")}</Link>
        </nav>
        <nav aria-label={t("About this project", "Tungkol sa proyektong ito")}>
          <p className="v32-footer-head">{t("About this project", "Tungkol sa proyektong ito")}</p>
          <Link to="/about">{t("About", "Tungkol dito")}</Link>
          <Link to="/pondo#sources">{t("Sources", "Mga source")}</Link>
          <a href="https://github.com/KuyaLoy/betterkabugao/issues" target="_blank" rel="noreferrer">{t("Corrections", "Pagtatama")}</a>
          <a href={links.repository} target="_blank" rel="noreferrer">GitHub</a>
          <Link to="/sitemap">Sitemap</Link>
          <a href={links.directory} target="_blank" rel="noreferrer">BetterLGU</a>
        </nav>
      </div>
      <div className="fg-wrap v32-credit">
        {t("Built by", "Ginawa ni")} {developer.name} · {siteContent.license} · {t("Part of the BetterGov.ph volunteer network", "Bahagi ng BetterGov.ph volunteer network")}
      </div>
    </footer>
  );
}
