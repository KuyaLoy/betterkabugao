/**
 * Pondo evidence records — three separate scopes, never summed.
 *
 * Money vocabulary, never interchangeable: appropriation (budget authority)
 * is not ABC / tender ceiling, is not an award, is not expenditure (paid).
 * Each record carries the full metadata schema from the V3 data checklist:
 * title, geography + PSGC, period, value + unit, amount type/scope, source
 * publisher + URL + page/row, last checked, status.
 */

export type PondoAmountType = "expenditure" | "fund total" | "appropriation" | "ABC";

export type PondoAmount = {
  value: number;
  currency: "PHP";
  /** Required — a money figure without a type must never publish. */
  type: PondoAmountType;
  labelEn: string;
  labelFil: string;
};

export type PondoRecord = {
  id: string;
  titleEn: string;
  titleFil: string;
  badgeEn: string;
  badgeFil: string;
  geography: string;
  psgc: string;
  period: string;
  amounts: readonly PondoAmount[];
  /** Plain-language "what this is / is not" line. */
  noteEn: string;
  noteFil: string;
  sourcePublisher: string;
  sourceUrl: string;
  sourceDetail: string;
  lastChecked: string;
  status: "verified" | "needs confirmation";
};

export const PONDO_RECORDS: readonly PondoRecord[] = [
  {
    id: "ldf-fy2023",
    titleEn: "Local Development Fund — what was spent, FY2023",
    titleFil: "Local Development Fund — magkano ang nagastos, FY2023",
    badgeEn: "Historical · one fund",
    badgeFil: "Historical · isang pondo",
    geography: "Kabugao, Apayao",
    psgc: "1408104000",
    period: "FY2023",
    amounts: [
      {
        value: 19157829,
        currency: "PHP",
        type: "expenditure",
        labelEn: "LDF expenditures, FY2023 (BLGF)",
        labelFil: "Gastos ng LDF, FY2023 (BLGF)",
      },
      {
        value: 59898526,
        currency: "PHP",
        type: "fund total",
        labelEn: "Total fund for the same year (20% of NTA)",
        labelFil: "Kabuuang pondo sa parehong taon (20% ng NTA)",
      },
    ],
    noteEn:
      "Source: Bureau of Local Government Finance (BLGF), FY2023. This is one fund in one past year — it is not Kabugao's current budget, and it does not cover every peso the municipality handled.",
    noteFil:
      "Source: Bureau of Local Government Finance (BLGF), FY2023. Isang pondo ito sa isang nakaraang taon — hindi ito ang kasalukuyang budget ng Kabugao, at hindi nito sakop ang lahat ng pondong hinawakan ng munisipyo.",
    sourcePublisher: "Bureau of Local Government Finance (BLGF)",
    sourceUrl: "https://blgf.gov.ph/wp-content/uploads/2024/06/ANNEX-C-NTA-LDP-M.pdf#page=1",
    sourceDetail: "Annex C, disbursement rate of the 20% NTA component, Kabugao row, p.1",
    lastChecked: "2026-12-20",
    status: "verified",
  },
  {
    id: "bridge-fy2026",
    titleEn: "Bridge project — Piddig–Carasi–Calanasan–Langnao–Kabugao Road, Phase II",
    titleFil: "Proyektong tulay — Piddig–Carasi–Calanasan–Langnao–Kabugao Road, Phase II",
    badgeEn: "National · DPWH appropriation · FY2026",
    badgeFil: "National · DPWH appropriation · FY2026",
    geography: "Kabugao, Apayao (Sta. 0+600–Sta. 0+850)",
    psgc: "1408104000",
    period: "FY2026",
    amounts: [
      {
        value: 96406000,
        currency: "PHP",
        type: "appropriation",
        labelEn: "National · DPWH appropriation, FY2026 (DBM)",
        labelFil: "Appropriation para sa FY2026 (DBM)",
      },
    ],
    noteEn:
      "Amount appropriated for FY2026. An appropriation sets money aside — it is not yet a contract, and not yet a payment. No contractor, award or status is verified for this row.",
    noteFil:
      "Halagang inilaan para sa FY2026. Ang appropriation ay paglalaan ng pondo — hindi pa ito kontrata, at hindi pa bayad. Walang beripikadong contractor, award o status para sa row na ito.",
    sourcePublisher: "Department of Budget and Management (DBM)",
    sourceUrl:
      "https://www.dbm.gov.ph/wp-content/uploads/GAA/GAA2026/DBM-OFFICIAL-GAZETTE-FY-2026_VOLUME-1-C.pdf#page=240",
    sourceDetail: "FY2026 General Appropriations, DPWH detail, Kabugao bridge row",
    lastChecked: "2026-12-20",
    status: "verified",
  },
  {
    id: "cctv-abc",
    titleEn: "CCTV procurement — LGU-Kabugao (Contract No. SF Goods 2024-270)",
    titleFil: "CCTV procurement — LGU-Kabugao (Contract No. SF Goods 2024-270)",
    badgeEn: "Tender ceiling · not an award",
    badgeFil: "Tender ceiling · hindi award",
    geography: "Kabugao, Apayao",
    psgc: "1408104000",
    period: "2024 tender",
    amounts: [
      {
        value: 199000,
        currency: "PHP",
        type: "ABC",
        labelEn: "Approved Budget for the Contract (ABC), PhilGEPS",
        labelFil: "Approved Budget for the Contract (ABC), PhilGEPS",
      },
    ],
    noteEn:
      "Ceiling set for the tender. It is the most the procurement may cost — not the winning bid, and not money already spent. No award is published in the notice.",
    noteFil:
      "Ceiling na itinakda para sa tender. Ito ang pinakamataas na maaaring gastusin — hindi ito ang nanalong bid, at hindi pa ito nagagastos. Walang award na nakalathala sa notice.",
    sourcePublisher: "PhilGEPS",
    sourceUrl:
      "https://notices.philgeps.gov.ph/GEPS/Tender/PrintableBidNoticeAbstractUI.aspx?refid=11539261",
    sourceDetail: "Bid notice abstract, Contract No. SF Goods 2024-270",
    lastChecked: "2026-12-20",
    status: "verified",
  },
];

export const LDF_SPENT_SHARE = "31.98%";

const AMOUNT_TYPES: readonly string[] = ["expenditure", "fund total", "appropriation", "ABC"];

/** Build-time guard: metadata complete, money typed, scopes never summed. */
export function validatePondoRecords(records: readonly PondoRecord[]) {
  const errors: string[] = [];
  if (records.length !== 3) errors.push(`Expected 3 pondo records, received ${records.length}.`);
  const ids = new Set<string>();
  for (const record of records) {
    if (!record.id || ids.has(record.id)) errors.push(`Duplicate or missing id: ${record.id}.`);
    ids.add(record.id);
    for (const field of ["titleEn", "geography", "psgc", "period", "sourcePublisher", "sourceDetail", "lastChecked"] as const) {
      if (!record[field]) errors.push(`Missing ${field} for ${record.id}.`);
    }
    if (!record.sourceUrl?.startsWith("https://")) errors.push(`Missing source URL for ${record.id}.`);
    if (!record.amounts?.length) errors.push(`No amounts for ${record.id}.`);
    for (const amount of record.amounts ?? []) {
      if (!AMOUNT_TYPES.includes(amount.type)) {
        errors.push(`Money without a valid type for ${record.id}: ${JSON.stringify(amount)}`);
      }
      if (amount.currency !== "PHP" || !(amount.value > 0)) {
        errors.push(`Invalid amount for ${record.id}.`);
      }
    }
  }
  // Cross-scope sums must never appear as a published figure.
  const values = records.flatMap((r) => (r.amounts ?? []).map((a) => a.value));
  for (let i = 0; i < values.length; i++) {
    for (let j = i + 1; j < values.length; j++) {
      // The LDF spent/total pair shares one scope; its sum is still not a figure.
      if (values.includes(values[i] + values[j])) {
        errors.push(`Summed pondo figure present: ${values[i]} + ${values[j]}.`);
      }
    }
  }
  return errors.length === 0 ? { valid: true as const } : { valid: false as const, errors };
}

export function formatPeso(value: number): string {
  return `₱${value.toLocaleString("en-PH")}`;
}
