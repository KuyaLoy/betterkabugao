import { Link } from "react-router-dom";
import {
  BarangayDirectoryPreview,
  ContactsSection,
  DibagatPhoto,
  ExploreStory,
  HeroSearch,
  PondoSection,
  ServicesSection,
  SourcesSection,
} from "../components/FieldGuide";
import { useLanguage } from "../lib/language";

/**
 * Homepage — V3 "Field Guide to Kabugao".
 * Mobile: headline, search, 2x2 Filipino shortcuts, then the Dibagat photo.
 * Desktop: navy-ink headline, one plain line, prominent search, photo with
 * breathing room. Then services, Pondo (after services), directory,
 * Explore story, essential contacts, sources / still-to-verify.
 */
export function HomePage() {
  const { t } = useLanguage();
  const shortcuts = [
    {
      to: "/services",
      label: "Serbisyo",
      sub: t("Documents and permits, by what you need to do", "Dokumento at permit, ayon sa gagawin mo"),
    },
    {
      to: "/government/barangays",
      label: "Hanapin ang Barangay",
      sub: t("Every barangay, searchable by name", "Lahat ng barangay, mahahanap ayon sa pangalan"),
    },
    {
      to: "/pondo",
      label: "Pondo at Proyekto",
      sub: t("What the records say about public money", "Ano ang sinasabi ng records tungkol sa pondo"),
    },
    {
      to: "/explore",
      label: "Explore Kabugao",
      sub: t("The river, the place, the people", "Ang ilog, ang lugar, ang mga tao"),
    },
  ] as const;

  return (
    <>
      <div className="fg-hero">
        <div className="fg-wrap fg-hero-grid">
          <div className="fg-hero-copy">
            <p className="fg-eyebrow">
              {t("Kabugao, Apayao \u00b7 A field guide", "Kabugao, Apayao \u00b7 Gabay sa bayan")}
            </p>
            <h1 className="fg-hero-title">
              {t("Find your way around Kabugao.", "Hanapin ang kailangan mo sa Kabugao.")}
            </h1>
            <p className="fg-lede">
              {t(
                "Services, barangays, public money and essential numbers \u2014 in plain words, with the source beside every figure.",
                "Serbisyo, barangay, pondo ng bayan at mahahalagang numero \u2014 sa simpleng salita, may source bawat numero.",
              )}
            </p>
            <HeroSearch />
            <div className="fg-shortcuts">
              {shortcuts.map((shortcut) => (
                <Link className="fg-shortcut" to={shortcut.to} key={shortcut.to}>
                  <i aria-hidden="true">→</i>
                  <b>{shortcut.label}</b>
                  <span>{shortcut.sub}</span>
                </Link>
              ))}
            </div>
          </div>
          <DibagatPhoto />
        </div>
      </div>

      <ServicesSection />
      <PondoSection />
      <BarangayDirectoryPreview />
      <ExploreStory showPhoto={false} />
      <ContactsSection />
      <SourcesSection />
    </>
  );
}
