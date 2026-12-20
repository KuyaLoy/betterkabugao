import { Link } from "react-router-dom";
import { siteContent } from "../app/site-content";
import { useLanguage } from "../lib/language";

/** Field Guide footer: independence disclaimer on every page, plain links. */
export function SiteFooter() {
  const { t } = useLanguage();
  const { links, developer } = siteContent;
  return (
    <footer className="fg-footer">
      <div className="fg-wrap fg-footer-in">
        <div className="fg-footer__brand">
          <p className="fg-footer__wordmark">
            <b>BetterKabugao</b> —{" "}
            {t(
              "an independent, community-run field guide by a concerned citizen. Not the official website of the Municipality of Kabugao. Found an error? A correction with a source and a date is always welcome.",
              "isang independent, community-run na gabay ng isang concerned citizen. Hindi ito ang official website ng Munisipyo ng Kabugao. May nakitang mali? Laging welcome ang pagtatama na may source at petsa.",
            )}
          </p>
          <p className="fg-footer__disclaimer">{siteContent.disclaimer}</p>
          <p className="fg-footer__built">
            {t("Built by", "Ginawa ni")} <b>{developer.name}</b> · {siteContent.license} · v
            {siteContent.version} · {t("Part of the", "Bahagi ng")}{" "}
            <a href={links.betterGov} target="_blank" rel="noreferrer">
              BetterGov.ph
            </a>{" "}
            {t("volunteer network", "volunteer network")}
          </p>
        </div>
        <nav className="fg-footer__nav" aria-label={t("Footer", "Footer")}>
          <Link to="/services">{t("Services", "Serbisyo")}</Link>
          <Link to="/pondo">{t("Funds", "Pondo")}</Link>
          <Link to="/government/barangays">{t("Barangays", "Mga barangay")}</Link>
          <Link to="/government/officials">{t("Officials", "Mga opisyal")}</Link>
          <Link to="/emergency">{t("Contacts", "Mga numero")}</Link>
          <Link to="/statistics">{t("Statistics", "Estadistika")}</Link>
          <Link to="/projects">{t("Project records", "Project records")}</Link>
          <Link to="/sitemap">Sitemap</Link>
          <a href={links.repository} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={links.directory} target="_blank" rel="noreferrer">
            BetterLGU Directory
          </a>
        </nav>
      </div>
    </footer>
  );
}
