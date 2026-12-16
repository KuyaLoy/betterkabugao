/**
 * Services directory data.
 *
 * Honesty rule: requirements, fees and processing times are published ONLY
 * when an official Kabugao source states them. The municipality's Citizen's
 * Charter has not been obtained yet, so every guide below routes to the
 * official channel and says plainly what still needs office confirmation.
 * Never add a fee or a processing time here without its source.
 *
 * Verified 16 December 2026:
 * - Kabugao announced eLGU / eGovPH readiness (Discover Kabugao, the
 *   municipality's page, November 2025), with business registration in the
 *   eGovPH app.
 * - The national eLGU service list (DICT/DILG): business permit licensing,
 *   barangay clearance, building/working permits, community tax, health
 *   certificates, local civil registry, business tax, real property tax.
 *   Which of these are switched on for Kabugao inside the app must be
 *   checked in the app itself; this page does not claim each one is live.
 * - Deadline dates are statutory under the Local Government Code (RA 7160):
 *   business tax/permit renewal in the first 20 days of January and of each
 *   quarter (Secs. 165–167); real property tax in four installments due
 *   31 Mar / 30 Jun / 30 Sep / 31 Dec (Sec. 250). Municipal extensions or
 *   discounts announced by Kabugao take precedence.
 */

export type ServiceGuide = {
  title: string;
  office: string;
  body: string;
  steps: string[];
  status: "online" | "office" | "verify";
};

export const SERVICE_GUIDES: readonly ServiceGuide[] = [
  {
    title: "Business permit (new and renewal)",
    office: "Business Permits and Licensing Office · eGovPH app (eLGU)",
    body: "Kabugao announced eLGU and eGovPH readiness in November 2025, starting with business registration in the eGovPH app. Renewal falls in the first 20 days of January each year.",
    steps: [
      "Open the eGovPH app and look for Municipality of Kabugao under local government services.",
      "If the service is not yet available in the app, transact at the municipal hall instead.",
      "Confirm the current requirements and fees with the office before paying — they are not published here until the Citizen's Charter is obtained.",
    ],
    status: "online",
  },
  {
    title: "Birth, marriage and death records",
    office: "Local Civil Registry Office",
    body: "Local civil registry is part of the national eLGU service list. PSA-issued certificates are requested through the PSA; the municipal civil registry holds the local record.",
    steps: [
      "Check the eGovPH app for Kabugao civil registry services.",
      "For PSA copies, use the official PSA channels linked from the app.",
      "Confirm requirements and fees with the Local Civil Registry Office.",
    ],
    status: "verify",
  },
  {
    title: "Barangay clearance",
    office: "Your barangay hall",
    body: "Issued by your barangay. Barangay clearance is in the national eLGU list; availability for Kabugao's 21 barangays inside the app is not yet verified here.",
    steps: [
      "Go to your barangay hall, or check the eGovPH app first.",
      "Bring a valid ID; ask the barangay for its current requirements and fee.",
    ],
    status: "office",
  },
  {
    title: "Community tax certificate (cedula)",
    office: "Municipal Treasurer's Office",
    body: "Community tax is part of the national eLGU service list. Amounts depend on income and property; no figure is published here without the municipal schedule.",
    steps: [
      "Check the eGovPH app for Kabugao community tax.",
      "Or transact at the Municipal Treasurer's Office and confirm the amount there.",
    ],
    status: "verify",
  },
  {
    title: "Real property tax",
    office: "Municipal Treasurer's Office · Municipal Assessor's Office",
    body: "Payable annually or in four installments due 31 March, 30 June, 30 September and 31 December under the Local Government Code. Assessment questions go to the Assessor; payment to the Treasurer.",
    steps: [
      "Bring your latest tax declaration or previous receipt.",
      "Confirm assessed value, discounts and any municipal extension with the Treasurer before paying.",
    ],
    status: "office",
  },
  {
    title: "Health certificate / occupational permit",
    office: "Rural Health Unit",
    body: "Health certificates are part of the national eLGU service list and are issued through the Rural Health Unit. Requirements vary by occupation.",
    steps: [
      "Ask the Rural Health Unit for the current requirements for your occupation.",
      "Emergency and health numbers are on the hotlines page.",
    ],
    status: "office",
  },
  {
    title: "Building permit",
    office: "Municipal Engineering Office",
    body: "Building permits are part of the national eLGU service list. Plans and clearances are technical; start by asking the Engineering Office what your project needs.",
    steps: [
      "Consult the Municipal Engineering Office before construction.",
      "Confirm the documentary requirements and fees in writing.",
    ],
    status: "office",
  },
  {
    title: "Social welfare assistance",
    office: "Municipal Social Welfare and Development Office (MSWDO)",
    body: "The MSWDO handles social welfare programs for Kabugao residents. Program availability and requirements change; the office is the authoritative source.",
    steps: [
      "Visit the MSWDO at the municipal hall and describe the assistance you need.",
      "Ask which national or municipal programs are currently open and what documents they require.",
    ],
    status: "office",
  },
];

export type Deadline = {
  what: string;
  when: string;
  basis: string;
};

export const DEADLINES: readonly Deadline[] = [
  {
    what: "Business permit renewal and annual business tax",
    when: "First 20 days of January (by 20 January)",
    basis: "Local Government Code, Secs. 165–167",
  },
  {
    what: "Business tax, quarterly installments",
    when: "20 January · 20 April · 20 July · 20 October",
    basis: "Local Government Code, Secs. 165–167",
  },
  {
    what: "Real property tax, quarterly installments",
    when: "31 March · 30 June · 30 September · 31 December",
    basis: "Local Government Code, Sec. 250",
  },
];

export const SERVICES_SOURCES = {
  elguAnnouncement: {
    label: "Discover Kabugao — Kabugao is eLGU and eGovPH ready (November 2025)",
    href: "https://www.facebook.com/reel/1478548000942713/",
  },
  dilgElgu: {
    label: "DILG — eLGU service coverage",
    href: "https://dilg.gov.ph/article/pbbm-leads-launching-of-elgu-ereport-mobile-apps-abalos-says-lgus-moving-towards-automation-3137",
  },
} as const;
