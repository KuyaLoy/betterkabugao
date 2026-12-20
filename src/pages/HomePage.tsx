import { Link } from "react-router-dom";
import {
  BarangayDirectoryPreview,
  ContactsSection,
  HeroSearch,
  PondoSection,
  ServicesSection,
  SourcesSection,
} from "../components/FieldGuide";
import { HomeExploreSection } from "../components/HomeExploreSection";
import { useLanguage } from "../lib/language";

const HERO_WIDTHS = [480, 640, 960, 1280] as const;
const heroSrcSet = (ext: string) =>
  HERO_WIDTHS.map((w) => `/hero/dibagat-river-${w}.${ext} ${w}w`).join(", ");

/**
 * Homepage — V3.1 header/hero + Explore slice over the V3 civic blocks.
 * Hero priority: headline, one plain line, task search, four compact links.
 * Desktop: full-width Dibagat photograph under a navy scrim, search
 * integrated over it. Mobile: navy text area first (search before the
 * image), then a shorter photo crop blending out of the navy.
 * Civic order below is unchanged: services, Pondo, directory, Explore,
 * essential contacts, sources / still-to-verify.
 */
export function HomePage() {
  const { t } = useLanguage();
  const shortcuts = [
    { to: "/services", label: t("Services", "Serbisyo") },
    { to: "/government/barangays", label: t("Barangays", "Mga barangay") },
    { to: "/pondo", label: "Pondo at Proyekto" },
    { to: "/explore", label: t("Explore", "Kilalanin") },
  ] as const;

  return (
    <>
      <section className="v31-hero" aria-labelledby="v31-hero-title">
        <div className="fg-wrap v31-hero-in">
          <div className="v31-hero-copy">
            <p className="v31-eyebrow">
              {t("Kabugao, Apayao", "Kabugao, Apayao")}
            </p>
            <h1 id="v31-hero-title" className="v31-hero-title">
              {t("Find your way around Kabugao.", "Hanapin ang kailangan mo sa Kabugao.")}
            </h1>
            <p className="v31-lede">
              {t(
                "Services, barangays, public money and essential numbers — in plain words, with the source beside every figure.",
                "Serbisyo, barangay, pondo ng bayan at mahahalagang numero — sa simpleng salita, may source bawat numero.",
              )}
            </p>
            <HeroSearch />
            <nav
              className="v31-shortcuts"
              aria-label={t("Start here", "Magsimula dito")}
            >
              {shortcuts.map((shortcut) => (
                <Link className="v31-shortcut" to={shortcut.to} key={shortcut.to}>
                  <span>{shortcut.label}</span>
                  <i aria-hidden="true">→</i>
                </Link>
              ))}
            </nav>
          </div>
        </div>
        <figure className="v31-hero-media">
          <picture>
            <source
              type="image/avif"
              srcSet={heroSrcSet("avif")}
              sizes="(max-width: 860px) 100vw, 100vw"
            />
            <source
              type="image/webp"
              srcSet={heroSrcSet("webp")}
              sizes="(max-width: 860px) 100vw, 100vw"
            />
            <img
              src="/hero/dibagat-river-960.jpg"
              srcSet={heroSrcSet("jpg")}
              sizes="(max-width: 860px) 100vw, 100vw"
              width="1280"
              height="950"
              fetchPriority="high"
              alt={t(
                "The Apayao River winding between forested mountains at Barangay Dibagat, Kabugao",
                "Ang Apayao River na lumiliko sa pagitan ng magubat na bundok sa Barangay Dibagat, Kabugao",
              )}
            />
          </picture>
          <figcaption className="v31-hero-caption">
            <b>
              {t(
                "The Apayao River at Barangay Dibagat. ",
                "Ang Apayao River sa Barangay Dibagat. ",
              )}
            </b>
            {t(
              "Archival photograph by Andrew Garnett, June 2006 — the river and forest may look different today. Public domain, via Wikimedia Commons.",
              "Lumang larawan ni Andrew Garnett, Hunyo 2006 — maaaring iba na ang itsura ng ilog at gubat ngayon. Public domain, mula sa Wikimedia Commons.",
            )}
          </figcaption>
        </figure>
      </section>

      <ServicesSection />
      <PondoSection />
      <BarangayDirectoryPreview />
      <HomeExploreSection />
      <ContactsSection />
      <SourcesSection />
    </>
  );
}
