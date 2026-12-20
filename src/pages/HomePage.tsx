import { Link } from "react-router-dom";
import { HeroSearch } from "../components/FieldGuide";
import { HomeExploreSection } from "../components/HomeExploreSection";
import { useLanguage } from "../lib/language";
import { PONDO_RECORDS, formatPeso } from "../data/pondo";

/** V3.2 front door: navy hero (Dibagat photo reserved for Explore, shown once). */
export function HomePage() {
  const { t } = useLanguage();
  const shortcuts = [
    { to: "/government/barangays", label: t("Find my barangay", "Hanapin ang barangay ko") },
    { to: "/services#birth-certificate", label: t("Get a document", "Kumuha ng dokumento") },
    { to: "/pondo", label: t("Check funds & projects", "Tingnan ang pondo at proyekto") },
    { to: "/explore", label: t("Explore Kabugao", "Kilalanin ang Kabugao") },
  ] as const;
  const [ldf, bridge, cctv] = PONDO_RECORDS;
  return (
    <>
      <section className="v31-hero v32-hero" aria-labelledby="v32-hero-title">
        <div className="fg-wrap v31-hero-in">
          <div className="v31-hero-copy">
            <p className="v31-eyebrow">Kabugao, Apayao</p>
            <h1 id="v32-hero-title" className="v31-hero-title">{t("Find your way around Kabugao.", "Hanapin ang kailangan mo sa Kabugao.")}</h1>
            <p className="v31-lede">{t("Services, barangays, public money and essential numbers — in plain words, with the source beside every figure.", "Serbisyo, barangay, pondo ng bayan at mahahalagang numero — sa simpleng salita, may source bawat numero.")}</p>
            <HeroSearch />
            <nav className="v31-shortcuts" aria-label={t("Start here", "Magsimula dito")}>
              {shortcuts.map((s) => (
                <Link className="v31-shortcut" to={s.to} key={s.to}><span>{s.label}</span><i aria-hidden="true">→</i></Link>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <section className="v32-home-block" aria-labelledby="home-services">
        <div className="fg-wrap">
          <p className="v31-eyebrow v31-eyebrow--blue">{t("Services", "Serbisyo")}</p>
          <h2 id="home-services" className="v31-h2">{t("Start with the document, not the office.", "Magsimula sa dokumento, hindi sa opisina.")}</h2>
          <div className="v32-two">
            <article>
              <h3>{t("PSA document copy", "Kopya mula sa PSA")}</h3>
              <p>{t("The national copy schools, employers and agencies usually ask for.", "Ang national copy na karaniwang hinihingi ng paaralan, employer at ahensya.")}</p>
              <Link className="v31-text-link" to="/services#psa-copy">{t("PSA route →", "Daan ng PSA →")}</Link>
            </article>
            <article>
              <h3>{t("Local civil registration", "Local civil registration")}</h3>
              <p>{t("Register a birth, marriage or death, or fix the local record in Kabugao.", "Irehistro ang kapanganakan, kasal o pagkamatay, o ayusin ang local record sa Kabugao.")}</p>
              <Link className="v31-text-link" to="/services#local-registration">{t("Local route →", "Local na daan →")}</Link>
            </article>
          </div>
          <p className="v32-entry"><Link className="v31-text-link" to="/government/barangays">{t("Find my barangay — 21 barangays, 16,425 residents (PSA 2024) →", "Hanapin ang barangay ko — 21 barangay, 16,425 residente (PSA 2024) →")}</Link>{" "}
          <a className="v31-text-link" href="https://psa.gov.ph/classification/psgc/barangays/1408104000" target="_blank" rel="noreferrer">PSA source</a></p>
        </div>
      </section>

      <section className="v32-home-block v32-pondo-snap" aria-labelledby="home-pondo">
        <div className="fg-wrap">
          <p className="v31-eyebrow v31-eyebrow--blue">Pondo at Proyekto</p>
          <h2 id="home-pondo" className="v31-h2">{t("Public money, labelled by kind.", "Pondo ng bayan, may tatak ang uri.")}</h2>
          <ul className="v32-snap">
            <li><b>{formatPeso(ldf.amounts[0].value)}</b> {t("spent from the FY2023 Local Development Fund — historical, one fund only.", "nagastos mula sa FY2023 Local Development Fund — historical, isang pondo lang.")} <a href={ldf.sourceUrl} target="_blank" rel="noreferrer">BLGF source</a></li>
            <li><b>{formatPeso(bridge.amounts[0].value)}</b> {t("National · DPWH appropriation, FY2026 bridge — budgeted, not paid.", "National · DPWH appropriation, FY2026 tulay — inilaan, hindi bayad.")} <a href={bridge.sourceUrl} target="_blank" rel="noreferrer">DBM source</a></li>
            <li><b>{formatPeso(cctv.amounts[0].value)}</b> {t("CCTV tender ceiling — not an award.", "CCTV tender ceiling — hindi award.")} <a href={cctv.sourceUrl} target="_blank" rel="noreferrer">PhilGEPS source</a></li>
          </ul>
          <Link className="v31-cta" to="/pondo">{t("Check funds & projects", "Tingnan ang pondo at proyekto")}</Link>
        </div>
      </section>

      <HomeExploreSection />
    </>
  );
}
