import { chromium } from "playwright";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { startServer } from "./serve.mjs";

const out = mkdtempSync(join(tmpdir(), "betterkabugao-fieldbook-"));
const { server, base } = await startServer(0);
const browser = await chromium.launch({ headless: true });
const checks = [];
const check = (name, pass, detail = "") => {
  checks.push({ name, pass: Boolean(pass), detail });
  console.log(`${pass ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
};

try {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({ viewport: { width, height: width === 1440 ? 900 : 844 } });
    const page = await context.newPage();
    for (const [route, label] of [["/statistics", "statistics"], ["/projects", "projects"], ["/", "home"]]) {
      await page.goto(`${base}${route}`, { waitUntil: "domcontentloaded" });
      if (label === "statistics" || label === "home") await page.waitForTimeout(650);
      await page.screenshot({ path: join(out, `${label}-${width}.png`), fullPage: true });
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      check(`${label} ${width}: no horizontal overflow`, scrollWidth <= width, `${scrollWidth}/${width}`);

      if (label === "statistics") {
        check(`${width}: statistics fact and distinct official sources`, await page.getByRole("heading", { name: "A place, counted over time." }).isVisible() && await page.locator(".fieldbook-stats__number").innerText() === "16,425" && (await page.locator(".fieldbook-stats__official a").getAttribute("href")).includes("openstat.psa.gov.ph") && (await page.locator(".stats-chart__selected a").getAttribute("href")).includes("psa.gov.ph/classification/psgc"));
        check(`${width}: nine plotted observations and source table`, await page.locator(".stats-chart__point").count() === 9 && await page.locator(".stats-table tbody tr").count() === 9);
        const point = page.getByRole("button", { name: "2015: 15,537 people" });
        await point.focus();
        await page.keyboard.press("Enter");
        check(`${width}: keyboard selection and focus`, (await page.locator(".stats-chart__selected").innerText()).includes("15,537") && await point.evaluate((element) => getComputedStyle(element).outlineStyle !== "none"));
        check(`${width}: point target >=44px`, (await point.boundingBox()).height >= 44);
        await page.emulateMedia({ reducedMotion: "reduce" });
        check(`${width}: reduced-motion line is static and visible`, await page.locator(".stats-chart__line").evaluate((element) => { const css = getComputedStyle(element); return css.animationName === "none" && css.strokeDashoffset === "0px"; }));
        await page.emulateMedia({ reducedMotion: "no-preference" });
      }

      if (label === "projects") {
        check(`${width}: 13 records and selected source folio`, await page.locator(".projects__record").count() === 13 && (await page.locator(".projects__focus").innerText()).includes("23PB0014") && (await page.locator(".projects__focus .projects__focus-source").getAttribute("href")).includes("arcgis"));
        check(`${width}: amount type and status date remain visible`, (await page.locator(".projects__focus").innerText()).includes("Unavailable") && (await page.locator(".projects__focus").innerText()).includes("7 Dec 2023"));
        check(`${width}: index amounts are legible on blue`, await page.locator(".projects__record .projects__index-amount").first().evaluate((element) => getComputedStyle(element).color === "rgb(255, 255, 255)"));
        if (width === 1440) {
          await page.getByRole("button", { name: "Inspect 23PB0015" }).click();
          check("1440: index changes focused folio", (await page.locator(".projects__focus").innerText()).includes("₱67,550,000"));
        } else {
          const detail = page.locator(".projects__record").filter({ has: page.getByRole("button", { name: "Inspect 23PB0015" }) }).locator("details");
          await detail.locator("summary").click();
          check("390: long full-title disclosure opens", await detail.evaluate((element) => element.open) && (await detail.innerText()).includes("Convergence and Special Support Program"));
        }
        await page.locator(".projects__filter-disclosure summary").click();
        await page.getByLabel("Filter by status").selectOption("ongoing");
        check(`${width}: filter changes folio without stale selection`, await page.locator(".projects__record").count() === 1 && (await page.locator(".projects__focus").innerText()).includes("22PB0002"));
      }

      if (label === "home") {
        const population = await page.locator(".fieldbook-home__population").boundingBox();
        const works = await page.locator(".fieldbook-home__works").boundingBox();
        const shape = await page.locator(".fieldbook-home__works").evaluate((element) => getComputedStyle(element).clipPath);
        check(`${width}: aligned feature spread`, width === 1440 ? Math.abs(population.x - 58) < 1 && Math.abs(population.y - works.y) < 1 && Math.abs(population.height - works.height) < 1 : Math.abs(population.x - 17) < 1 && Math.abs(population.x - works.x) < 1 && Math.abs(population.width - works.width) < 1 && Math.abs(population.y + population.height - works.y) < 1 && shape === "none", JSON.stringify({ population, works, shape }));
        check(`${width}: routes and official sources visible`, await page.getByRole("link", { name: /Explore the nine verified counts/ }).isVisible() && await page.getByRole("link", { name: /Open PSA OpenSTAT/ }).isVisible() && await page.getByRole("link", { name: /Open official DPWH source/ }).isVisible() && await page.getByRole("link", { name: /Open Public Works Watch/ }).isVisible());
      }
    }
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}

console.log(`Screenshots: ${out}`);
console.log(`${checks.filter((item) => item.pass).length}/${checks.length} checks passed`);
process.exitCode = checks.some((item) => !item.pass) ? 1 : 0;
