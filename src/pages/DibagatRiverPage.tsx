import { Link } from "react-router-dom";
import { DibagatPhoto } from "../components/FieldGuide";
import { useLanguage } from "../lib/language";

/**
 * /explore/dibagat-river/ — V3.1's single place detail.
 * Name, barangay, why it matters, credited + dated archival photograph,
 * and a plain "Before you go": access is unverified, so this page invents
 * no directions, hours, fees or map pin.
 */
export function DibagatRiverPage() {
  const { t } = useLanguage();
  return (
    <article className="v31-place">
      <div className="fg-wrap">
        <nav
          className="v31-crumbs"
          aria-label={t("Breadcrumb", "Breadcrumb")}
        >
          <Link to="/">{t("Home", "Home")}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/explore">{t("Explore Kabugao", "Kilalanin ang Kabugao")}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Dibagat River</span>
        </nav>

        <p className="v31-eyebrow v31-eyebrow--blue">
          {t("Explore Kabugao · Barangay Dibagat", "Kilalanin ang Kabugao · Barangay Dibagat")}
        </p>
        <h1 className="v31-place-title">Dibagat River</h1>
        <p className="v31-place-lede">
          {t(
            "The Apayao River where it bends through Barangay Dibagat, between forested Cordillera slopes — the view this guide opens with, and the first place story it tells.",
            "Ang Apayao River kung saan ito lumiliko sa Barangay Dibagat, sa pagitan ng magubat na dalisdis ng Cordillera — ang tanawing bumubukas sa gabay na ito, at ang unang kuwento ng lugar na ikinukuwento nito.",
          )}
        </p>

        <div className="v31-place-media">
          <DibagatPhoto explore />
        </div>

        <div className="v31-place-grid">
          <div className="v31-place-main">
            <h2 className="v31-h2 v31-h2--small">
              {t("Why this place", "Bakit mahalaga ang lugar na ito")}
            </h2>
            <p>
              {t(
                "Dibagat is one of Kabugao's 21 barangays, home to 701 residents in the PSA 2024 count. The river is part of daily geography here, not a backdrop: a wide, quiet bend of the Apayao River held between green slopes.",
                "Isa ang Dibagat sa 21 barangay ng Kabugao, tahanan ng 701 residente sa bilang ng PSA 2024. Bahagi ang ilog ng pang-araw-araw na heograpiya rito, hindi lang tanawin: isang maluwag at tahimik na liko ng Apayao River sa pagitan ng luntiang dalisdis.",
              )}
            </p>
            <p>
              {t(
                "The photograph above is archival — Andrew Garnett, June 2006, public domain via Wikimedia Commons. It is shown credited and dated, never as a current view: the river, banks and forest may look different today.",
                "Luma ang larawan sa itaas — Andrew Garnett, Hunyo 2006, public domain mula sa Wikimedia Commons. Ipinapakita ito nang may credit at petsa, hindi bilang kasalukuyang tanawin: maaaring iba na ngayon ang itsura ng ilog, pampang at gubat.",
              )}
            </p>

            <h2 className="v31-h2 v31-h2--small">
              {t("Archival sources", "Mga lumang source")}
            </h2>
            <ul className="v31-source-list">
              <li>
                {t(
                  "Photograph — Andrew Garnett, June 2006, archival, public domain. ",
                  "Larawan — Andrew Garnett, Hunyo 2006, archival, public domain. ",
                )}
                <a
                  href="https://commons.wikimedia.org/wiki/File:Dibagat_river.JPG"
                  target="_blank"
                  rel="noreferrer"
                >
                  commons.wikimedia.org — Dibagat_river.JPG
                </a>
              </li>
              <li>
                {t(
                  "Barangay Dibagat — 701 residents, PSA 2024 POPCEN; PSGC 1408104006. ",
                  "Barangay Dibagat — 701 residente, PSA 2024 POPCEN; PSGC 1408104006. ",
                )}
                <Link to="/government/barangays/dibagat">
                  {t("Dibagat in the barangay directory", "Dibagat sa directory ng mga barangay")}
                </Link>
              </li>
            </ul>
          </div>

          <aside className="v31-before" aria-labelledby="before-you-go">
            <h2 id="before-you-go" className="v31-before-title">
              {t("Before you go", "Bago ka pumunta")}
            </h2>
            <p>
              <strong>
                {t("Access is unverified.", "Hindi pa beripikado ang access.")}
              </strong>{" "}
              {t(
                "This guide has not confirmed how to reach the riverbank, whether visitors are received, or what it costs — so it publishes no directions, opening hours, fees or map pin for this place.",
                "Hindi pa nakukumpirma ng gabay na ito kung paano mararating ang pampang, kung tumatanggap ng bisita, o kung magkano — kaya wala itong inilalathalang direksyon, oras, bayad o map pin para sa lugar na ito.",
              )}
            </p>
            <p>
              {t(
                "Tourism details are being verified with the Apayao Provincial Tourism Office and the LGU. Until then, treat the 2006 photograph as history, ask locally before travelling, and check current river and weather conditions with people on the ground.",
                "Bine-verify pa ang tourism details sa Apayao Provincial Tourism Office at sa LGU. Hanggang noon, ituring na kasaysayan ang larawan noong 2006, magtanong muna sa mga tao roon bago bumiyahe, at alamin ang kasalukuyang lagay ng ilog at panahon sa mga nasa lugar.",
              )}
            </p>
            <p>
              <Link className="v31-text-link" to="/explore">
                {t("← Back to Explore Kabugao", "← Bumalik sa Kilalanin ang Kabugao")}
              </Link>
            </p>
          </aside>
        </div>
      </div>
    </article>
  );
}
