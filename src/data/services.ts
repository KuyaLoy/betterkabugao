/**
 * Service routing copy — V3.
 *
 * Rules (data checklist): PSA copy vs local civil registration are two
 * different routes; no Kabugao fees, office hours, requirements or
 * processing times are published (no Citizen's Charter obtained); the
 * business-permit online claim is hedged to verify-in-app. The validator
 * below fails the build if invented specifics creep back in.
 */

export type ServiceRoute = {
  id: string;
  whoEn: string;
  whoFil: string;
  titleEn: string;
  titleFil: string;
  bodyEn: string;
  bodyFil: string;
};

export const SERVICE_ROUTES: readonly ServiceRoute[] = [
  {
    id: "route-psa",
    whoEn: "Route A · National",
    whoFil: "Daan A · National",
    titleEn: "PSA document copy",
    titleFil: "Kopya mula sa PSA",
    bodyEn:
      "For a PSA-issued copy of a birth, marriage or death certificate — the copy usually asked for by schools, employers and national agencies. Request it through official PSA channels.",
    bodyFil:
      "Para sa kopyang galing sa PSA ng birth, marriage o death certificate — ang karaniwang hinihingi ng paaralan, employer at national agencies. I-request ito sa official PSA channels.",
  },
  {
    id: "route-local",
    whoEn: "Route B · Local",
    whoFil: "Daan B · Lokal",
    titleEn: "Local civil registration",
    titleFil: "Local civil registration",
    bodyEn:
      "For registering a birth, marriage or death in Kabugao, or questions about the local record itself — including late registration and corrections. This is handled by the Local Civil Registry Office (LCRO) at the municipal hall.",
    bodyFil:
      "Para sa pagpaparehistro ng kapanganakan, kasal o pagkamatay sa Kabugao, o tanong tungkol sa local record mismo — kasama ang late registration at corrections. Ito ay sa Local Civil Registry Office (LCRO) sa municipal hall.",
  },
];

export const BIRTH_CERTIFICATE_STEPS = [
  {
    titleEn: "Were you asked for a “PSA copy”?",
    titleFil: "“PSA copy” ba ang hinihingi sa iyo?",
    bodyEn:
      "Use Route A. A local copy will not substitute for it, and the PSA copy is requested through official PSA channels — not at the municipal hall.",
    bodyFil:
      "Daan A ang gamitin. Hindi kapalit nito ang local copy, at ang PSA copy ay sa official PSA channels nire-request — hindi sa municipal hall.",
  },
  {
    titleEn: "Is the birth not yet registered, or is there an error in the local record?",
    titleFil: "Hindi pa ba rehistrado ang kapanganakan, o may mali sa local record?",
    bodyEn:
      "Use Route B. Registration and questions about the local record start with the Local Civil Registry Office in Kabugao.",
    bodyFil:
      "Daan B ang gamitin. Ang pagpaparehistro at tanong sa local record ay nagsisimula sa Local Civil Registry Office ng Kabugao.",
  },
  {
    titleEn: "Not sure which one you hold?",
    titleFil: "Hindi sigurado kung alin ang hawak mo?",
    bodyEn:
      "Ask the office or agency that requested the document which copy they accept, and get the requirements in writing before paying anything.",
    bodyFil:
      "Itanong sa opisina o ahensyang humihingi kung aling kopya ang tinatanggap nila, at hingin nang nakasulat ang requirements bago magbayad.",
  },
] as const;

export const SERVICE_STILL_TO_CONFIRM = [
  {
    en: "Fees and processing time: not published here until Kabugao's Citizen's Charter is obtained.",
    fil: "Bayad at tagal ng proseso: hindi muna ilalagay dito hangga't wala ang Citizen's Charter ng Kabugao.",
  },
  {
    en: "Office hours: not verified yet — confirm before travelling.",
    fil: "Oras ng opisina: hindi pa beripikado — kumpirmahin bago bumiyahe.",
  },
  {
    en: "Online availability for Kabugao: not claimed here until it is checked in the official app itself.",
    fil: "Kung online na ito para sa Kabugao: hindi muna sasabihin dito hangga't hindi nache-check sa official app mismo.",
  },
] as const;

export const BARANGAY_CLEARANCE = {
  titleEn: "Barangay clearance: start at your barangay hall.",
  titleFil: "Barangay clearance: magsimula sa barangay hall ninyo.",
  bodyEn:
    "A personal barangay clearance (for residency, ID or work) starts at your own barangay hall. A barangay business clearance is different — it is part of the mayor's permit process at the municipal hall. Requirements and fees for Kabugao are not verified here yet, so confirm them at the hall before travelling or paying.",
  bodyFil:
    "Ang personal na barangay clearance (para sa residency, ID o trabaho) ay nagsisimula sa sarili ninyong barangay hall. Iba ang barangay business clearance — bahagi ito ng mayor's permit process sa municipal hall. Hindi pa beripikado dito ang requirements at bayad para sa Kabugao, kaya kumpirmahin muna sa hall bago bumiyahe o magbayad.",
} as const;

export const BUSINESS_PERMIT = {
  titleEn: "Business permit: verify in the app first.",
  titleFil: "Business permit: i-verify muna sa app.",
  bodyEn:
    "Kabugao announced eGovPH/eLGU readiness starting with business registration (November 2025). Check the app for Municipality of Kabugao; if the service is not available there, transact at the municipal hall / BPLO. We do not claim the online service is switched on until it is checked in the app itself.",
  bodyFil:
    "Nag-anunsyo ang Kabugao ng eGovPH/eLGU readiness na nagsisimula sa business registration (Nobyembre 2025). I-check sa app ang Municipality of Kabugao; kung wala pa roon ang serbisyo, sa municipal hall / BPLO makipag-transact. Hindi namin sinasabing naka-on na ang online service hangga't hindi nache-check sa app mismo.",
} as const;

/** Every published services string, for the forbidden-claim validator. */
export const SERVICE_TEXT: string = [
  ...SERVICE_ROUTES.flatMap((r) => [r.titleEn, r.bodyEn, r.titleFil, r.bodyFil]),
  ...BIRTH_CERTIFICATE_STEPS.flatMap((s) => [s.titleEn, s.bodyEn, s.titleFil, s.bodyFil]),
  ...SERVICE_STILL_TO_CONFIRM.flatMap((s) => [s.en, s.fil]),
  BARANGAY_CLEARANCE.titleEn,
  BARANGAY_CLEARANCE.bodyEn,
  BARANGAY_CLEARANCE.titleFil,
  BARANGAY_CLEARANCE.bodyFil,
  BUSINESS_PERMIT.titleEn,
  BUSINESS_PERMIT.bodyEn,
  BUSINESS_PERMIT.titleFil,
  BUSINESS_PERMIT.bodyFil,
].join("\n");

const FORBIDDEN: ReadonlyArray<{ pattern: RegExp; why: string }> = [
  { pattern: /₱\s?\d/, why: "peso fee figure" },
  { pattern: /\b\d{1,2}:\d{2}\s?(am|pm)\b/i, why: "office hours" },
  { pattern: /start online/i, why: "unverified online claim" },
  { pattern: /\bapply online\b/i, why: "unverified online claim" },
  { pattern: /\b\d+\s?(working\s)?days?\b/i, why: "processing time" },
];

/** Rejects invented fees/hours/processing/online claims in services copy. */
export function validateServiceText(text: string) {
  const errors = FORBIDDEN.filter(({ pattern }) => pattern.test(text)).map(
    ({ why }) => `Forbidden services claim: ${why}.`,
  );
  return errors.length === 0 ? { valid: true as const } : { valid: false as const, errors };
}
