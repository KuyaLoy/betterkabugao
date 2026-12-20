/**
 * Field Guide sections (V3) — shared by home, /services, /pondo, /explore.
 *
 * Copy follows the approved preview; every figure carries its source beside
 * it. Lists render server-side (prerendered HTML carries barangays and
 * contacts with no JS); search/filter/toggle only enhance.
 */
import { useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BARANGAYS } from "../data/barangays";
import { HOTLINES, HOTLINE_SOURCE, formatInternational, telHref } from "../data/hotlines";
import { NEXT_BARANGAY_ELECTION } from "../data/officials";
import { LDF_SPENT_SHARE, PONDO_RECORDS, formatPeso } from "../data/pondo";
import {
  BARANGAY_CLEARANCE,
  BIRTH_CERTIFICATE_STEPS,
  BUSINESS_PERMIT,
  SERVICE_ROUTES,
  SERVICE_STILL_TO_CONFIRM,
} from "../data/services";
import { useLanguage } from "../lib/language";
import { searchSite } from "../lib/search";

const HERO_WIDTHS = [480, 640, 960, 1280] as const;
const heroSrcSet = (ext: string) =>
  HERO_WIDTHS.map((w) => `/hero/dibagat-river-${w}.${ext} ${w}w`).join(", ");

export function DibagatPhoto({
  explore = false,
  lazy = false,
}: {
  explore?: boolean;
  /** Below-the-fold placements (Dibagat barangay page) load lazily. */
  lazy?: boolean;
}) {
  const { t } = useLanguage();
  return (
    <figure className="fg-photo">
      <picture>
        <source type="image/avif" srcSet={heroSrcSet("avif")} sizes="(max-width: 860px) 100vw, 560px" />
        <source type="image/webp" srcSet={heroSrcSet("webp")} sizes="(max-width: 860px) 100vw, 560px" />
        <img
          className="fg-photo__img"
          src="/hero/dibagat-river-960.jpg"
          srcSet={heroSrcSet("jpg")}
          sizes="(max-width: 860px) 100vw, 560px"
          width="1280"
          height="950"
          fetchPriority={explore || lazy ? undefined : "high"}
          loading={lazy ? "lazy" : undefined}
          alt={t(
            "The Apayao River winding between forested mountains at Barangay Dibagat, Kabugao",
            "Ang Apayao River na lumiliko sa pagitan ng magubat na bundok sa Barangay Dibagat, Kabugao",
          )}
        />
      </picture>
      <figcaption className="fg-caption">
        <b>{explore ? "Dibagat. " : t("The Apayao River at Barangay Dibagat. ", "Ang Apayao River sa Barangay Dibagat. ")}</b>
        {t(
          "Archival photograph by Andrew Garnett, June 2006 — the river and forest may look different today. Public domain, via Wikimedia Commons.",
          "Lumang larawan ni Andrew Garnett, Hunyo 2006 — maaaring iba na ang itsura ng ilog at gubat ngayon. Public domain, mula sa Wikimedia Commons.",
        )}
      </figcaption>
    </figure>
  );
}

/** Hero search: live results, arrow keys, Enter to first hit, Escape back. */
export function HeroSearch() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const trimmed = query.trim();
  const results = useMemo(
    () => (trimmed.length >= 2 ? searchSite(trimmed, 6) : []),
    [trimmed],
  );
  const showResults = open && trimmed.length >= 2;

  function onKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape") {
      setOpen(false);
      inputRef.current?.focus();
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const options = [
      ...event.currentTarget
        .closest(".fg-searchbox")
        ?.querySelectorAll<HTMLAnchorElement>("[role='option']") ?? [],
    ];
    if (options.length === 0) return;
    event.preventDefault();
    const index = options.indexOf(document.activeElement as HTMLAnchorElement);
    if (event.key === "ArrowDown") options[index < 0 ? 0 : Math.min(index + 1, options.length - 1)]?.focus();
    else if (index <= 0) inputRef.current?.focus();
    else options[index - 1]?.focus();
  }

  return (
    <form
      className="fg-searchbox"
      role="search"
      method="get"
      action="/search"
      autoComplete="off"
      onKeyDown={onKeyDown}
      onSubmit={(event) => {
        event.preventDefault();
        if (results[0]) navigate(results[0].path);
        else if (trimmed) navigate(`/search?q=${encodeURIComponent(trimmed)}`);
      }}
    >
      <label className="fg-searchbox__label" htmlFor="fg-q">
        {t("What do you need today?", "Ano ang kailangan mo ngayon?")}
      </label>
      <div className="fg-search-row">
        <input
          id="fg-q"
          ref={inputRef}
          type="search"
          name="q"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder={t("“Dibagat”, “bridge”…", "“Dibagat”, “tulay”…")}
          aria-describedby="fg-search-hint"
        />
        <button type="submit">{t("Search", "Hanapin")}</button>
      </div>
      <p id="fg-search-hint" className="fg-search-hint">
        {t(
          "Searches services, barangays, funds and contacts.",
          "Hinahanap nito ang serbisyo, barangay, pondo at numero.",
        )}
      </p>
      <p className="sr-only" aria-live="polite">
        {showResults
          ? results.length > 0
            ? `${results.length} ${results.length === 1 ? "result" : "results"} for ${trimmed}`
            : `No results for ${trimmed}`
          : ""}
      </p>
      {showResults &&
        (results.length > 0 ? (
          <ul className="fg-results" role="listbox" aria-label={t("Search results", "Resulta ng paghahanap")}>
            {results.map((entry) => (
              <li key={`${entry.kind}-${entry.title}`}>
                <Link role="option" aria-selected="false" to={entry.path}>
                  <span>
                    <span className="fg-results__title">{entry.title}</span>
                    <span className="fg-results__desc">{entry.summary}</span>
                  </span>
                  <span className="fg-results__kind">{entry.kind}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="fg-results fg-results--none">
            <p>
              {t(`Nothing matches “${trimmed}”.`, `Walang tumutugma sa “${trimmed}”.`)}{" "}
              <Link to="/services">{t("Browse services", "Tingnan ang serbisyo")}</Link> ·{" "}
              <Link to="/emergency">{t("Essential contacts", "Mahahalagang numero")}</Link> ·{" "}
              <Link to="/sitemap">{t("All pages", "Lahat ng pahina")}</Link>
            </p>
          </div>
        ))}
    </form>
  );
}

export function ServicesSection({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const { t } = useLanguage();
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <section className="fg-block" id="serbisyo" aria-labelledby="serbisyo-title">
      <div className="fg-wrap">
        <div className="fg-sec-head">
          <p className="fg-eyebrow">{t("Services", "Serbisyo")}</p>
          <Heading id="serbisyo-title" className="fg-h2">
            {t("Start with the document, not the office.", "Magsimula sa dokumento, hindi sa opisina.")}
          </Heading>
          <p>
            {t(
              "Birth, marriage and death records travel two different routes. Picking the right one first saves a trip.",
              "Dalawa ang daan ng birth, marriage at death records. Ang tamang daan muna ang piliin para hindi masayang ang biyahe.",
            )}
          </p>
        </div>

        <div className="fg-routes">
          {SERVICE_ROUTES.map((route, index) => (
            <article className={index === 1 ? "fg-route fg-route--alt" : "fg-route"} id={route.id} key={route.id}>
              <p className="fg-route__who">{t(route.whoEn, route.whoFil)}</p>
              <h3>{t(route.titleEn, route.titleFil)}</h3>
              <p>{t(route.bodyEn, route.bodyFil)}</p>
              {index === 0 ? (
                <span className="fg-route__links">
                  <a className="fg-route__go" href="#psa-copy">{t("PSA copy route →", "Daan ng PSA copy →")}</a>
                  <a className="fg-route__go" href="https://psa.gov.ph/birth-certificate" target="_blank" rel="noreferrer">psa.gov.ph/birth-certificate ↗</a>
                </span>
              ) : (
                <a className="fg-route__go" href="#local-registration">{t("Local registration route →", "Daan ng local registration →")}</a>
              )}
            </article>
          ))}
        </div>

        <div className="fg-detail" id="birth-certificate">
          <p className="fg-eyebrow">{t("Service detail", "Detalye ng serbisyo")}</p>
          <h3 className="fg-detail__title">
            {t("Birth certificate: which route is yours?", "Birth certificate: alin ang daan mo?")}
          </h3>
          <p className="fg-detail__lede">
            {t("A neighbourly way to decide, before you travel or queue.", "Simpleng paraan para magdesisyon, bago bumiyahe o pumila.")}
          </p>
          <div className="fg-detail-grid">
            <div id="psa-copy"><h4>{t("PSA copy", "PSA copy")}</h4><p>{t("National route: request through official PSA channels. ", "National na daan: i-request sa official PSA channels. ")}<a href="https://psa.gov.ph/birth-certificate" target="_blank" rel="noreferrer">psa.gov.ph/birth-certificate</a></p></div>
            <div id="local-registration"><h4>{t("Local registration", "Local registration")}</h4><p>{t("Local route: registration and corrections start at Kabugao's Local Civil Registry Office. Local fees, hours and requirements are unverified here.", "Local na daan: ang rehistro at corrections ay nagsisimula sa Local Civil Registry Office ng Kabugao. Hindi beripikado dito ang local fees, oras at requirements.")}</p></div>
            <ol className="fg-steps">
              {BIRTH_CERTIFICATE_STEPS.map((step) => (
                <li key={step.titleEn}>
                  <b>{t(step.titleEn, step.titleFil)}</b> {t(step.bodyEn, step.bodyFil)}
                </li>
              ))}
            </ol>
            <aside className="fg-verify">
              <h4>{t("Still to confirm — we will not guess", "Kailangan pang kumpirmahin — hindi kami manghuhula")}</h4>
              <ul>
                {SERVICE_STILL_TO_CONFIRM.map((item) => (
                  <li key={item.en}>{t(item.en, item.fil)}</li>
                ))}
              </ul>
            </aside>
          </div>
          <p className="fg-source-line">
            {t("Source: PSA civil registration guidance, last checked 2026-12-20. ", "Source: PSA civil registration guidance, huling nache-check 2026-12-20. ")}
            <a href="https://psa.gov.ph/statistics/technical-notes/1684061339" target="_blank" rel="noreferrer">
              psa.gov.ph — civil registration technical notes
            </a>
          </p>
        </div>

        <div className="fg-clearance" id="barangay-clearance">
          <p className="fg-eyebrow">{t("Also asked for", "Madalas ding hingin")}</p>
          <h3>{t(BARANGAY_CLEARANCE.titleEn, BARANGAY_CLEARANCE.titleFil)}</h3>
          <p>{t(BARANGAY_CLEARANCE.bodyEn, BARANGAY_CLEARANCE.bodyFil)}</p>
        </div>

        <div className="fg-clearance" id="business-permit">
          <p className="fg-eyebrow">{t("Business", "Negosyo")}</p>
          <h3>{t(BUSINESS_PERMIT.titleEn, BUSINESS_PERMIT.titleFil)}</h3>
          <p>{t(BUSINESS_PERMIT.bodyEn, BUSINESS_PERMIT.bodyFil)}</p>
        </div>
      </div>
    </section>
  );
}

export function PondoSection({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const { t } = useLanguage();
  const Heading = headingLevel === 1 ? "h1" : "h2";
  const [ldf, bridge, cctv] = PONDO_RECORDS;
  return (
    <section className="fg-block fg-pondo" id="pondo" aria-labelledby="pondo-title">
      <div className="fg-wrap">
        <div className="fg-sec-head">
          <p className="fg-eyebrow">Pondo at Proyekto · {t("Funds & projects", "Pondo at proyekto")}</p>
          <Heading id="pondo-title" className="fg-h2">
            {t(
              "Public money, labelled by what kind of number it is.",
              "Pondo ng bayan, may tatak kung anong klaseng numero ito.",
            )}
          </Heading>
          <p>
            {t(
              "An appropriation is not a payment. A tender ceiling is not an award. Each figure below says which it is — and figures from different scopes are never added together.",
              "Ang appropriation ay hindi bayad. Ang tender ceiling ay hindi award. Bawat numero sa ibaba ay nagsasabi kung ano ito — at hindi pinagsasama ang magkakaibang scope.",
            )}
          </p>
        </div>

        <article className="fg-evidence" id={ldf.id}>
          <div className="fg-evidence-top">
            <h3>{t(ldf.titleEn, ldf.titleFil)}</h3>
            <span className="fg-badge">{t(ldf.badgeEn, ldf.badgeFil)}</span>
          </div>
          <div className="fg-figures">
            <div className="fg-figure">
              <b>{formatPeso(ldf.amounts[0].value)}</b>
              <span>{t(ldf.amounts[0].labelEn, ldf.amounts[0].labelFil)}</span>
            </div>
            <div className="fg-figure">
              <b>{formatPeso(ldf.amounts[1].value)}</b>
              <span>{t(ldf.amounts[1].labelEn, ldf.amounts[1].labelFil)}</span>
            </div>
            <div className="fg-figure">
              <b>{LDF_SPENT_SHARE}</b>
              <span>{t("Share of the fund that was spent", "Bahagi ng pondong nagastos")}</span>
            </div>
          </div>
          <div
            className="fg-bar"
            role="img"
            aria-label={t(
              "31.98 percent of the FY2023 Local Development Fund was spent",
              "31.98 porsiyento ng FY2023 Local Development Fund ang nagastos",
            )}
          >
            <i />
          </div>
          <p className="fg-evidence__note">{t(ldf.noteEn, ldf.noteFil)}</p>
          <p className="fg-evidence__source">
            {ldf.sourcePublisher} · {ldf.sourceDetail} · {t("last checked", "huling nache-check")}{" "}
            {ldf.lastChecked} ·{" "}
            <a href={ldf.sourceUrl} target="_blank" rel="noreferrer">
              blgf.gov.ph — Annex C (PDF, p.1)
            </a>
          </p>
          <div className="fg-pondo-links">
            <Link to="/projects">{t("See project records", "Tingnan ang project records")}</Link>
            <a href="/data/pondo.json">{t("Download pondo data (JSON)", "I-download ang pondo data (JSON)")}</a>
            <a href="/data/pondo.csv">{t("CSV", "CSV")}</a>
            <a href="#sources">{t("Sources & what is unverified", "Mga source at hindi pa beripikado")}</a>
          </div>
        </article>

        <div className="fg-records">
          {[bridge, cctv].map((record) => (
            <article className="fg-record" id={record.id} key={record.id}>
              <span className="fg-badge">{t(record.badgeEn, record.badgeFil)}</span>
              <b className="fg-record__amount">{formatPeso(record.amounts[0].value)}</b>
              <h3 className="fg-record__title">{t(record.titleEn, record.titleFil)}</h3>
              <p>{t(record.noteEn, record.noteFil)}</p>
              <p className="fg-evidence__source">
                {record.sourcePublisher} · {record.sourceDetail} ·{" "}
                {t("last checked", "huling nache-check")} {record.lastChecked} ·{" "}
                <a href={record.sourceUrl} target="_blank" rel="noreferrer">
                  {record.id === "bridge-fy2026" ? "dbm.gov.ph — FY2026 GAA Vol. 1-C (PDF)" : "notices.philgeps.gov.ph — CCTV bid notice"}
                </a>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BarangayDirectoryPreview() {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const sorted = useMemo(() => [...BARANGAYS].sort((a, b) => a.name.localeCompare(b.name)), []);
  const needle = query.trim().toLowerCase();
  const shown = needle
    ? sorted.filter((b) => b.name.toLowerCase().includes(needle) || b.psgc.includes(needle))
    : sorted;
  return (
    <section className="fg-block" id="barangay" aria-labelledby="barangay-title">
      <div className="fg-wrap">
        <div className="fg-sec-head">
          <p className="fg-eyebrow">{t("Barangays", "Mga barangay")}</p>
          <h2 id="barangay-title" className="fg-h2">
            {t("Find your barangay.", "Hanapin ang barangay mo.")}
          </h2>
          <p>
            {t(
              "21 barangays · 16,425 residents (PSA 2024). A simple list first — type a name to narrow it down.",
              "21 barangay · 16,425 residente (PSA 2024). Simpleng listahan muna — mag-type ng pangalan para paliitin ito.",
            )}
          </p>
        </div>
        <div className="fg-dir-tools">
          <div className="fg-dir-field">
            <label htmlFor="fg-brgy-q">{t("Search barangays", "Hanapin ang barangay")}</label>
            <input
              id="fg-brgy-q"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("e.g. Dibagat, Waga, Poblacion…", "hal. Dibagat, Waga, Poblacion…")}
            />
          </div>
          <p className="fg-dir-count" aria-live="polite">
            {needle
              ? t(`${shown.length} matching`, `${shown.length} ang tumutugma`)
              : t(
                  "Alphabetical · residents, PSA 2024 · Kabugao PSGC 1408104000",
                  "Ayon sa pangalan · residente, PSA 2024 · PSGC ng Kabugao 1408104000",
                )}
          </p>
        </div>
        <ul className="fg-barangays">
          {shown.map((b) => (
            <li key={b.slug}>
              <Link to={`/government/barangays/${b.slug}`} aria-label={`Barangay ${b.name}, ${b.population.toLocaleString("en-PH")} residents, PSGC ${b.psgc}`}>
                <span className="fg-barangays__name">
                  {b.name}
                  <span className="fg-barangays__psgc">PSGC {b.psgc}</span>
                </span>
                <span className="fg-barangays__pop">{b.population.toLocaleString("en-PH")}</span>
              </Link>
              <a
                className="fg-barangays__map"
                href={`https://www.openstreetmap.org/?mlat=${b.lat}&mlon=${b.lon}#map=14/${b.lat}/${b.lon}`}
                target="_blank"
                rel="noreferrer"
                aria-label={t(`Map of ${b.name} on OpenStreetMap (opens in new tab)`, `Mapa ng ${b.name} sa OpenStreetMap (bubukas sa bagong tab)`)}
              >
                {t("Map ↗", "Mapa ↗")}
              </a>
            </li>
          ))}
        </ul>
        {shown.length === 0 && (
          <p className="fg-dir-empty">
            {t(
              "No barangay matches that name. Check the spelling, or clear the search to see the full list.",
              "Walang barangay na tumutugma sa pangalang iyon. I-check ang spelling, o burahin ang search para makita ang buong listahan.",
            )}
          </p>
        )}
        <details className="fg-mapnote">
          <summary>{t("About the map (optional)", "Tungkol sa mapa (opsyonal)")}</summary>
          <p>
            {t(
              "The list above is the directory — no map is needed to use it. Each “Map” link opens that barangay's location on OpenStreetMap (new tab), using place coordinates from OpenStreetMap contributors (ODbL). Coordinates mark the place, not its official boundary; for boundaries, the PSA/NAMRIA record governs. Source: PSA PSGC, Kabugao 1408104000, last checked 2026-12-20.",
              "Ang listahan sa itaas ang directory — hindi kailangan ng mapa para gamitin ito. Ang bawat “Mapa” link ay nagbubukas ng lokasyon ng barangay sa OpenStreetMap (bagong tab), gamit ang coordinates mula sa OpenStreetMap contributors (ODbL). Ang coordinates ay marka ng lugar, hindi ng official boundary; para sa hangganan, ang PSA/NAMRIA record ang masusunod. Source: PSA PSGC, Kabugao 1408104000, huling nache-check 2026-12-20.",
            )}{" "}
            <a href="https://psa.gov.ph/classification/psgc/barangays/1408104000" target="_blank" rel="noreferrer">
              psa.gov.ph — PSGC barangays of Kabugao
            </a>{" "}
            ·{" "}
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
              OpenStreetMap
            </a>
          </p>
        </details>
      </div>
    </section>
  );
}

export function ExploreStory({
  headingLevel = 2,
  showPhoto = true,
}: {
  headingLevel?: 1 | 2;
  /**
   * Home passes false: the hero already carries this exact photograph, and
   * repeating it full-size in the story was a QA P3 duplicate. The story
   * text and the link to the Dibagat page (where the photo now also lives)
   * stay; /explore keeps the photo.
   */
  showPhoto?: boolean;
}) {
  const { t } = useLanguage();
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <section className="fg-block" id="explore" aria-labelledby="explore-title">
      <div className={showPhoto ? "fg-wrap fg-explore-grid" : "fg-wrap fg-explore-grid fg-explore-grid--text"}>
        {showPhoto ? <DibagatPhoto explore /> : null}
        <div className="fg-explore-copy">
          <p className="fg-eyebrow">{t("Explore Kabugao", "Kilalanin ang Kabugao")}</p>
          <Heading id="explore-title" className="fg-h2">
            {t("Dibagat, where the river bends.", "Dibagat, kung saan lumiliko ang ilog.")}
          </Heading>
          <p>
            {t(
              showPhoto
                ? "The Apayao River runs through Barangay Dibagat — 701 residents in the PSA 2024 count — between forested Cordillera slopes, photographed here in June 2006."
                : "The Apayao River runs through Barangay Dibagat — 701 residents in the PSA 2024 count — between forested Cordillera slopes. It is the view on this page's cover, photographed in June 2006; the same archival photograph, credited and dated, is on Dibagat's own page.",
              showPhoto
                ? "Dumadaloy ang Apayao River sa Barangay Dibagat — 701 residente sa bilang ng PSA 2024 — sa pagitan ng magubat na dalisdis ng Cordillera, kinunan dito noong Hunyo 2006."
                : "Dumadaloy ang Apayao River sa Barangay Dibagat — 701 residente sa bilang ng PSA 2024 — sa pagitan ng magubat na dalisdis ng Cordillera. Ito ang tanawin sa cover ng pahinang ito, kinunan noong Hunyo 2006; ang parehong lumang larawan, may credit at petsa, ay nasa sariling pahina ng Dibagat.",
            )}
          </p>
          <p>
            {t(
              "Kabugao is a wide, quiet town. This guide adds one place story at a time, each photograph credited and dated. Visitor access is unverified, so no listings, fees or schedules are published. Provincial context: Apayao is part of UNESCO's yApayaos Biosphere Reserve — that is not a designation or access claim for this river bend.",
              "Maluwag at tahimik na bayan ang Kabugao. Isang kuwento ng lugar sa bawat pagkakataon, bawat larawan may credit at petsa. Hindi beripikado ang visitor access, kaya walang listings, bayad o schedule. Provincial context: bahagi ang Apayao ng UNESCO yApayaos Biosphere Reserve — hindi ito designation o access claim para sa likong ito ng ilog.",
            )}
          </p>
          <p>
            <a className="fg-inline-link" href="https://www.unesco.org/en/mab/yapayaos?hub=66369" target="_blank" rel="noreferrer">UNESCO — yApayaos Biosphere Reserve ↗</a>
          </p>
          <p>
            <Link className="fg-inline-link" to="/explore/dibagat-river/">{t("View place story →", "Tingnan ang kuwento ng lugar →")}</Link>{" · "}
            <Link className="fg-inline-link" to="/government/barangays/dibagat">{t("Dibagat barangay record →", "Record ng Barangay Dibagat →")}</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

const ESSENTIAL_IDS = ["mdrrmo", "kmps", "bfp", "aph", "rhu", "mswdo"];

export function ContactsSection() {
  const { t } = useLanguage();
  const essential = HOTLINES.filter((h) => ESSENTIAL_IDS.includes(h.id));
  return (
    <section className="fg-block" id="contacts" aria-labelledby="contacts-title">
      <div className="fg-wrap">
        <div className="fg-sec-head">
          <p className="fg-eyebrow">{t("Essential contacts", "Mahahalagang numero")}</p>
          <h2 id="contacts-title" className="fg-h2">
            {t("Who to call, calmly listed.", "Sino ang tatawagan, maayos na nakalista.")}
          </h2>
          <p>
            {t(
              "For a life-threatening emergency, use Emergency 911 in the header first. For everything else, these are the local offices.",
              "Para sa emergency na nakasalalay ang buhay, gamitin muna ang Emergency 911 sa header. Para sa iba, ito ang mga local na opisina.",
            )}
          </p>
        </div>
        <div className="fg-contacts">
          {essential.map((h) => (
            <article className="fg-contact" id={`contact-${h.id}`} key={h.id}>
              <p className="fg-contact__abbr">{h.abbreviation}</p>
              <h3>{h.name}</h3>
              <p>{h.purpose}</p>
              {h.numbers.map((number) => (
                <span key={number} className="fg-contact__num">
                  <a className="fg-contact__tel" href={telHref(number)} aria-label={`Call ${h.name}, ${formatInternational(number)}`}>{formatInternational(number)}</a>
                  <small>{t("Needs confirmation — single-source poster, 15 Apr 2026; not proof the line is active.", "Kailangang kumpirmahin — iisang poster, 15 Abr 2026; hindi patunay na aktibo ang linya.")}</small>
                </span>
              ))}
            </article>
          ))}
        </div>
        <p className="fg-source-note">
          <span className="fg-badge fg-badge--green">{t("Needs confirmation", "Kailangang kumpirmahin")}</span>{" "}
          {t(
            "Local numbers transcribed from a Discover Kabugao Facebook poster dated 15 April 2026 — a single source, not yet re-verified against the poster or corroborated by a second source, so please confirm before relying on them for non-urgent matters. Numbers are shown in +63 form so they also work when calling from abroad. Last checked 2026-12-20. Source: ",
            "Ang local numbers ay kinopya mula sa Discover Kabugao Facebook poster na may petsang 15 Abril 2026 — iisang source lang, hindi pa muling nache-check sa poster mismo o nakukumpirma ng pangalawang source, kaya pakikumpirma muna bago umasa rito para sa hindi urgent na bagay. Naka-+63 ang mga numero para gumana rin kapag tumatawag mula sa ibang bansa. Huling nache-check 2026-12-20. Source: ",
          )}
          <a href={HOTLINE_SOURCE.url} target="_blank" rel="noreferrer">
            facebook.com/discoverkabugao (15 April 2026 poster)
          </a>{" "}
          · <Link to="/emergency">{t("All published numbers", "Lahat ng nakalathalang numero")}</Link>
        </p>
      </div>
    </section>
  );
}

export function SourcesSection() {
  const { t } = useLanguage();
  return (
    <section className="fg-block" id="sources" aria-labelledby="sources-title">
      <div className="fg-wrap">
        <div className="fg-sec-head">
          <p className="fg-eyebrow">{t("Sources", "Mga source")}</p>
          <h2 id="sources-title" className="fg-h2">
            {t(
              "Where this came from — and what we are still checking.",
              "Saan ito galing — at ano pa ang bine-verify namin.",
            )}
          </h2>
        </div>
        <div className="fg-sources-grid">
          <div>
            <h3>{t("On record", "Nasa record")}</h3>
            <ul>
              <li>
                {t(
                  "Population by barangay — PSA 2024 POPCEN. Kabugao PSGC 1408104000; each barangay's PSGC is listed beside its name in the directory above (e.g. Dibagat 1408104006, Waga 1408104022). Last checked 2026-12-20.",
                  "Populasyon bawat barangay — PSA 2024 POPCEN. PSGC ng Kabugao 1408104000; ang PSGC ng bawat barangay ay katabi ng pangalan nito sa directory sa itaas (hal. Dibagat 1408104006, Waga 1408104022). Huling nache-check 2026-12-20.",
                )}
                <br />
                <a href="https://psa.gov.ph/classification/psgc/barangays/1408104000" target="_blank" rel="noreferrer">
                  psa.gov.ph — PSGC barangays of Kabugao (1408104000)
                </a>
              </li>
              <li>
                {t(
                  "Local Development Fund, FY2023 — BLGF Annex C disbursement rate, Kabugao row. Historical, one fund. Last checked 2026-12-20.",
                  "Local Development Fund, FY2023 — BLGF Annex C disbursement rate, row ng Kabugao. Historical, isang pondo. Huling nache-check 2026-12-20.",
                )}
                <br />
                <a href={PONDO_RECORDS[0].sourceUrl} target="_blank" rel="noreferrer">
                  blgf.gov.ph — Annex C (PDF, p.1)
                </a>
              </li>
              <li>
                {t(
                  "Bridge appropriation, FY2026 — DBM FY2026 General Appropriations, DPWH detail for the Kabugao bridge. An appropriation, not a payment. Last checked 2026-12-20.",
                  "Bridge appropriation, FY2026 — DBM FY2026 General Appropriations, DPWH detail para sa tulay ng Kabugao. Appropriation ito, hindi bayad. Huling nache-check 2026-12-20.",
                )}
                <br />
                <a href={PONDO_RECORDS[1].sourceUrl} target="_blank" rel="noreferrer">
                  dbm.gov.ph — FY2026 GAA Vol. 1-C (PDF)
                </a>
              </li>
              <li>
                {t(
                  "CCTV tender ceiling — PhilGEPS bid notice, LGU-Kabugao, Contract No. SF Goods 2024-270. A ceiling (ABC), not an award. Last checked 2026-12-20.",
                  "CCTV tender ceiling — PhilGEPS bid notice, LGU-Kabugao, Contract No. SF Goods 2024-270. Ceiling (ABC) ito, hindi award. Huling nache-check 2026-12-20.",
                )}
                <br />
                <a href={PONDO_RECORDS[2].sourceUrl} target="_blank" rel="noreferrer">
                  notices.philgeps.gov.ph — CCTV bid notice
                </a>
              </li>
              <li>
                {t(
                  `Next barangay and SK elections: ${NEXT_BARANGAY_ELECTION.label} (RA 12326, second Monday of November 2028). Official Gazette copy still to be obtained. Last checked 2026-12-20.`,
                  "Susunod na barangay at SK elections: 13 Nobyembre 2028 (RA 12326, ikalawang Lunes ng Nobyembre 2028). Kukunin pa ang Official Gazette copy. Huling nache-check 2026-12-20.",
                )}
                <br />
                <a href={NEXT_BARANGAY_ELECTION.sourceUrl} target="_blank" rel="noreferrer">
                  lawphil.net — RA 12326
                </a>
              </li>
              <li>
                {t(
                  "Emergency 911 — DILG Unified 911, national, free and 24/7, distinct from the local numbers above. Last checked 2026-12-20.",
                  "Emergency 911 — DILG Unified 911, national, libre at 24/7, iba sa local numbers sa itaas. Huling nache-check 2026-12-20.",
                )}
                <br />
                <a
                  href="https://dilg.gov.ph/article/one-number-for-all-emergencies-unified-911-to-launch-nationwide-16890"
                  target="_blank"
                  rel="noreferrer"
                >
                  dilg.gov.ph — Unified 911
                </a>
              </li>
              <li>
                {t(
                  "Dibagat photograph — Andrew Garnett, June 2006, archival, public domain. Place coordinates — OpenStreetMap contributors (ODbL). Last checked 2026-12-20.",
                  "Larawan ng Dibagat — Andrew Garnett, Hunyo 2006, archival, public domain. Coordinates ng lugar — OpenStreetMap contributors (ODbL). Huling nache-check 2026-12-20.",
                )}
                <br />
                <a href="https://commons.wikimedia.org/wiki/File:Dibagat_river.JPG" target="_blank" rel="noreferrer">
                  commons.wikimedia.org — Dibagat_river.JPG
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3>{t("Still to verify", "Bine-verify pa")}</h3>
            <ul>
              <li>
                {t(
                  "Land area — two official figures disagree and the primary PSA OpenSTAT row has not been captured, so no figure is shown until they are reconciled. Last checked 2026-12-20.",
                  "Lawak ng lupa — dalawang official na numero ang hindi magkasundo at hindi pa nakukuha ang primary PSA OpenSTAT row, kaya wala munang ipinapakita hangga't hindi naaayos. Huling nache-check 2026-12-20.",
                )}
              </li>
              <li>
                {t(
                  "School and enrolment counts — only a secondary mirror is in hand, so they are not promoted here. Last checked 2026-12-20.",
                  "Bilang ng paaralan at mag-aaral — secondary mirror lang ang hawak, kaya hindi muna ipinapakita dito. Huling nache-check 2026-12-20.",
                )}
              </li>
              <li>
                {t(
                  "Service fees, office hours and online availability — waiting on Kabugao's Citizen's Charter and an in-app check. Last checked 2026-12-20.",
                  "Bayad sa serbisyo, oras ng opisina at kung online na — hinihintay ang Citizen's Charter ng Kabugao at check sa app mismo. Huling nache-check 2026-12-20.",
                )}
              </li>
              <li>
                {t(
                  "Barangay officials roster and a second source for local hotline numbers (single-source poster, 15 April 2026, linked under Essential contacts). Last checked 2026-12-20.",
                  "Listahan ng barangay officials at pangalawang source para sa local hotline numbers (iisang poster, 15 Abril 2026, naka-link sa Mahahalagang numero). Huling nache-check 2026-12-20.",
                )}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
