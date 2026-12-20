import { Link } from "react-router-dom";
import { DibagatPhoto } from "./FieldGuide";
import { useLanguage } from "../lib/language";

/**
 * V3.1 homepage Explore section — one place story, after the civic blocks.
 * Strong photograph, short Dibagat story, one guide link. The photograph is
 * archival (Andrew Garnett, June 2006) and credited in its caption; no
 * tourism listing, fee or schedule is claimed.
 */
export function HomeExploreSection() {
  const { t } = useLanguage();
  return (
    <section className="v31-explore" id="explore" aria-labelledby="explore-title">
      <div className="fg-wrap v31-explore-grid">
        <div className="v31-explore-media">
          <DibagatPhoto explore lazy />
        </div>
        <div className="v31-explore-copy">
          <p className="v31-eyebrow v31-eyebrow--blue">
            {t("Explore Kabugao", "Kilalanin ang Kabugao")}
          </p>
          <h2 id="explore-title" className="v31-h2">
            {t("Dibagat, where the river bends.", "Dibagat, kung saan lumiliko ang ilog.")}
          </h2>
          <p>
            {t(
              "The Apayao River runs through Barangay Dibagat — 701 residents in the PSA 2024 count — between forested Cordillera slopes. This archival view was photographed in June 2006, so the river and forest may look different today.",
              "Dumadaloy ang Apayao River sa Barangay Dibagat — 701 residente sa bilang ng PSA 2024 — sa pagitan ng magubat na dalisdis ng Cordillera. Kinunan ang lumang tanawing ito noong Hunyo 2006, kaya maaaring iba na ang itsura ng ilog at gubat ngayon.",
            )}
          </p>
          <p>
            {t(
              "One place at a time, each photograph credited and dated — no stock photo standing in for home, and no visitor details published before they are verified.",
              "Isang lugar sa bawat pagkakataon, bawat larawan may credit at petsa — walang stock photo na ipapalit sa sariling bayan, at walang detalye para sa bisita na ilalathala bago ma-verify.",
            )}
          </p>
          <p className="v31-explore-actions">
            <Link className="v31-cta" to="/explore/dibagat-river/">
              {t("View place guide", "Tingnan ang gabay sa lugar")}{" "}
              <span aria-hidden="true">→</span>
            </Link>
            <Link className="v31-text-link" to="/government/barangays/dibagat">
              {t("Find Dibagat in the directory", "Hanapin ang Dibagat sa directory")}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
