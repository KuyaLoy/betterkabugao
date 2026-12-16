/**
 * Generates open-data downloads (CSV/JSON) from the same data modules the
 * pages render, so downloads can never drift from the site.
 * Run manually after data changes: node scripts/build-open-data.mjs
 * Outputs are committed under public/data/.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const outDir = new URL("public/data/", root);
await mkdir(outDir, { recursive: true });

const barangaysSource = await readFile(new URL("src/data/barangays.ts", root), "utf8");
const blocks = barangaysSource
  .slice(barangaysSource.indexOf("export const BARANGAYS"), barangaysSource.indexOf("/** Google Maps pin"))
  .split(/\{\s*name:/)
  .slice(1);

const barangays = blocks.map((block) => {
  const field = (pattern) => block.match(pattern)?.[1];
  return {
    name: field(/^\s*"([^"]+)"/),
    slug: field(/slug:\s*"([^"]+)"/),
    psgc: field(/psgc:\s*"(\d+)"/),
    population_2024_popcen: Number(field(/population:\s*(\d+)/)),
    latitude: Number(field(/lat:\s*([\d.]+)/)),
    longitude: Number(field(/lon:\s*([\d.]+)/)),
    place: field(/place:\s*"([^"]+)"/),
    former_name: field(/oldName:\s*"([^"]+)"/) ?? "",
  };
});
if (barangays.length !== 21) throw new Error(`Expected 21 barangays, parsed ${barangays.length}`);
const total = barangays.reduce((sum, b) => sum + b.population_2024_popcen, 0);
if (total !== 16425) throw new Error(`Barangay populations sum to ${total}, expected 16425`);

const populationSource = await readFile(new URL("src/data/population.ts", root), "utf8");
const observations = [...populationSource.matchAll(/\{ year: (\d+), population: (\d+), source: "(\w+)" \}/g)].map(
  (m) => ({ year: Number(m[1]), population: Number(m[2]), source_id: m[3] }),
);
if (observations.length === 0) throw new Error("No population observations parsed");

function toCsv(rows) {
  const headers = Object.keys(rows[0]);
  const escape = (value) => {
    const text = String(value ?? "");
    return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
  };
  return [headers.join(","), ...rows.map((row) => headers.map((h) => escape(row[h])).join(","))].join("\n") + "\n";
}

await writeFile(new URL("barangays.csv", outDir), toCsv(barangays));
await writeFile(
  new URL("barangays.json", outDir),
  JSON.stringify(
    {
      dataset: "Kabugao barangays",
      municipality_psgc: "1408104000",
      population_source: "2024 POPCEN, Philippine Statistics Authority",
      coordinates_source: "OpenStreetMap place nodes (ODbL)",
      barangays,
    },
    null,
    2,
  ) + "\n",
);
await writeFile(new URL("population-observations.csv", outDir), toCsv(observations));
await writeFile(
  new URL("population-observations.json", outDir),
  JSON.stringify(
    {
      dataset: "Kabugao selected official population observations",
      note: "Published census/POPCEN counts, not annual estimates. Source records are linked on betterkabugao.org/statistics.",
      observations,
    },
    null,
    2,
  ) + "\n",
);

console.log(`OPEN_DATA_OK ${barangays.length} barangays, ${observations.length} observations`);
