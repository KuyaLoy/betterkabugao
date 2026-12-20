import { act, cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useNavigate } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";
import { BARANGAYS, BARANGAY_POPULATION_TOTAL } from "./data/barangays";
import { NEXT_BARANGAY_ELECTION } from "./data/officials";
import { PONDO_RECORDS, validatePondoRecords } from "./data/pondo";
import { SERVICE_TEXT, validateServiceText } from "./data/services";
import { searchSite } from "./lib/search";
import { closeSearchOverlay } from "./lib/search-overlay";
import { setLanguage } from "./lib/language";

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

afterEach(() => {
  cleanup();
  closeSearchOverlay();
  setLanguage("en");
  vi.unstubAllGlobals();
});

describe("V3 data validators", () => {
  it("barangay populations sum to the PSA municipal total", () => {
    expect(BARANGAYS).toHaveLength(21);
    expect(BARANGAYS.reduce((sum, b) => sum + b.population, 0)).toBe(16425);
    expect(BARANGAY_POPULATION_TOTAL).toBe(16425);
    expect(BARANGAYS.find((b) => b.slug === "dibagat")).toMatchObject({
      population: 701,
      psgc: "1408104006",
    });
    expect(BARANGAYS.find((b) => b.slug === "waga")?.population).toBe(159);
  });

  it("next barangay/SK election is 13 November 2028 under RA 12326", () => {
    expect(NEXT_BARANGAY_ELECTION).toMatchObject({
      date: "2028-11-13",
      label: "13 November 2028",
      law: "Republic Act 12326",
    });
  });

  it("pondo records are typed, separate and never summed", () => {
    expect(validatePondoRecords(PONDO_RECORDS)).toEqual({ valid: true });
    expect(PONDO_RECORDS).toHaveLength(3);
    const byId = Object.fromEntries(PONDO_RECORDS.map((r) => [r.id, r]));
    expect(byId["ldf-fy2023"].amounts).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ value: 19157829, type: "expenditure" }),
        expect.objectContaining({ value: 59898526, type: "fund total" }),
      ]),
    );
    expect(byId["bridge-fy2026"].amounts[0]).toMatchObject({
      value: 96406000,
      type: "appropriation",
    });
    expect(byId["cctv-abc"].amounts[0]).toMatchObject({ value: 199000, type: "ABC" });
    // No record may carry a cross-scope summed total.
    const sums = [19157829 + 96406000, 96406000 + 199000, 19157829 + 199000];
    for (const record of PONDO_RECORDS) {
      for (const amount of record.amounts) expect(sums).not.toContain(amount.value);
      expect(record.sourceUrl).toMatch(/^https:\/\//);
      expect(record.lastChecked).toBe("2026-12-20");
    }
    // Money without a type is rejected.
    const broken = structuredClone(PONDO_RECORDS) as unknown as Array<Record<string, unknown>>;
    (broken[0].amounts as Array<Record<string, unknown>>)[0].type = "";
    expect(validatePondoRecords(broken as never).valid).toBe(false);
  });

  it("services text invents no fees, hours, requirements or online claim", () => {
    expect(validateServiceText(SERVICE_TEXT)).toEqual({ valid: true });
    expect(SERVICE_TEXT).not.toMatch(/₱\s?\d/);
    expect(SERVICE_TEXT).not.toMatch(/\b\d{1,2}:\d{2}\s?(am|pm)\b/i);
    expect(SERVICE_TEXT.toLowerCase()).not.toContain("start online");
    expect(validateServiceText("Fee: ₱100, open 8:00 am").valid).toBe(false);
  });
});

describe("V3 search", () => {
  it("Dibagat returns the barangay record first", () => {
    const [first] = searchSite("Dibagat");
    expect(first).toMatchObject({ kind: "Barangay", path: "/government/barangays/dibagat" });
  });

  it("birth certificate returns the decision route first", () => {
    const [first] = searchSite("birth certificate");
    expect(first.path).toBe("/services#birth-certificate");
    expect(first.title).toMatch(/which route/i);
  });

  it("pondo, budget, bridge and CCTV return the correctly typed record", () => {
    expect(searchSite("pondo")[0].path).toMatch(/^\/pondo/);
    expect(searchSite("budget")[0].path).toMatch(/^\/pondo/);
    const bridge = searchSite("bridge")[0];
    expect(bridge.path).toBe("/pondo#bridge-fy2026");
    expect(bridge.summary).toMatch(/appropriation/i);
    expect(bridge.summary).not.toMatch(/\bpaid\b/i);
    const cctv = searchSite("CCTV")[0];
    expect(cctv.path).toBe("/pondo#cctv-abc");
    expect(cctv.summary).toMatch(/tender ceiling|ABC/i);
    expect(cctv.summary).toMatch(/not an award/i);
  });

  it("PSGC lookup finds Dibagat", () => {
    expect(searchSite("1408104006")[0]).toMatchObject({
      kind: "Barangay",
      path: "/government/barangays/dibagat",
    });
  });

  it("Filipino task terms resolve", () => {
    expect(searchSite("tulong").length).toBeGreaterThan(0);
    expect(searchSite("tulong")[0].path).toBe("/emergency");
    expect(searchSite("sunog")[0].title).toMatch(/fire|BFP/i);
    expect(searchSite("pulis")[0].title).toMatch(/police|KMPS/i);
    expect(searchSite("barangay clearance")[0].path).toBe("/services#barangay-clearance");
  });

  it("gibberish and one character match nothing (fallback is the page's job)", () => {
    expect(searchSite("zzqqxx")).toEqual([]);
    expect(searchSite("b")).toEqual([]);
  });
});

describe("V3 field guide home", () => {
  it("hero order, Filipino shortcut labels in EN, one 911, services before pondo", () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    renderAt("/");
    expect(
      screen.getByRole("heading", { level: 1, name: /Find your way around Kabugao/i }),
    ).toBeInTheDocument();
    const banner = screen.getByRole("banner");
    expect(within(banner).getByText(/Not the official website/i)).toBeInTheDocument();
    const emergency = within(banner).getByRole("link", { name: /Emergency 911/i });
    expect(emergency).toHaveAttribute("href", "tel:911");
    expect(screen.getAllByRole("link", { name: /Emergency 911/i })).toHaveLength(1);

    const main = screen.getByRole("main");
    for (const label of ["Services", "Barangays", "Pondo at Proyekto", "Explore"]) {
      expect(within(main).getAllByText(label).length).toBeGreaterThan(0);
    }
    const text = main.textContent ?? "";
    expect(text.indexOf("Start with the document")).toBeLessThan(
      text.indexOf("Public money, labelled"),
    );
    expect(text).toContain("₱19,157,829");
    expect(text).toContain("₱59,898,526");
    expect(text).toContain("31.98%");
    expect(text).toContain("₱96,406,000");
    expect(text).toContain("₱199,000");
    expect(text).not.toContain("935.12");
    expect(text).not.toContain("929.88");
    expect(text).not.toContain("₱670");
    expect(text).toContain("Needs confirmation");
    expect(text).toContain("15 April 2026");
    expect(text).toContain("13 November 2028");
    expect(text).toContain("Andrew Garnett");
    expect(text).toContain("June 2006");
    // Directory preview: all 21, Dibagat 701, Waga 159, PSGC shown.
    expect(within(main).getByText("PSGC 1408104006")).toBeInTheDocument();
    expect(within(main).getByText("701")).toBeInTheDocument();
    expect(within(main).getByText("159")).toBeInTheDocument();
  });

  it("hero search: keyboard arrows, enter target, escape, no-results fallback", async () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    const user = userEvent.setup();
    renderAt("/");
    const input = screen.getByLabelText(/What do you need today/i);
    await user.type(input, "Dibagat");
    const results = await screen.findByRole("listbox", { name: /search results/i });
    expect(within(results).getAllByRole("option")[0]).toHaveTextContent(/Dibagat/);
    await user.keyboard("{ArrowDown}");
    expect(document.activeElement).toHaveTextContent(/Dibagat/);
    await user.keyboard("{Escape}");
    expect(document.activeElement).toBe(input);

    await user.clear(input);
    await user.type(input, "zzqqxx");
    expect(await screen.findByText(/Nothing matches/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Browse services/i })).toBeInTheDocument();
  });

  it("FIL toggle switches chrome and keeps Filipino shortcuts", async () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    const user = userEvent.setup();
    renderAt("/");
    await user.click(screen.getByRole("button", { name: "FIL" }));
    expect(
      screen.getByRole("heading", { level: 1, name: /Hanapin ang kailangan mo sa Kabugao/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("Serbisyo").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Mga barangay").length).toBeGreaterThan(0);
    expect(document.documentElement.lang).toBe("fil");
    await user.click(screen.getByRole("button", { name: "EN" }));
    expect(document.documentElement.lang).toBe("en");
  });

  it("/pondo and /services deep links carry the typed records and decision route", () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    renderAt("/pondo");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Public money/i);
    expect(screen.getAllByText(/Pondo at Proyekto/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/not Kabugao's current budget/i).length).toBeGreaterThan(0);
    cleanup();
    renderAt("/services");
    expect(
      screen.getByRole("heading", { name: /Birth certificate: which route is yours/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/verify in the app|check the app/i).length).toBeGreaterThan(0);
  });
});

describe("V3 QA fixes", () => {
  function captureScroll() {
    const targets: string[] = [];
    Element.prototype.scrollIntoView = function (this: Element) {
      targets.push(this.id);
    };
    return targets;
  }

  it("search Enter to a hash route scrolls to and focuses the section", async () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    const targets = captureScroll();
    const user = userEvent.setup();
    renderAt("/");
    const input = screen.getByLabelText(/What do you need today/i);
    await user.type(input, "birth certificate");
    await user.keyboard("{Enter}");
    expect(
      await screen.findByRole("heading", { name: /Birth certificate: which route is yours/i }),
    ).toBeInTheDocument();
    await waitFor(() => expect(targets).toContain("birth-certificate"));
    expect(document.activeElement?.id).toBe("birth-certificate");
  });

  it("direct hash deep link scrolls on load; back/forward re-land on target", async () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    const targets = captureScroll();
    function Harness() {
      const navigate = useNavigate();
      return (
        <>
          <button type="button" onClick={() => navigate(-1)}>
            harness-back
          </button>
          <button type="button" onClick={() => navigate(1)}>
            harness-forward
          </button>
          <App />
        </>
      );
    }
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={["/", "/services#barangay-clearance"]} initialIndex={1}>
        <Harness />
      </MemoryRouter>,
    );
    await waitFor(() => expect(targets).toContain("barangay-clearance"));
    // First load does not steal focus (native anchor behaviour).
    expect(document.activeElement?.id).not.toBe("barangay-clearance");
    targets.length = 0;
    await user.click(screen.getByRole("button", { name: "harness-back" }));
    expect(
      await screen.findByRole("heading", { level: 1, name: /Find your way around Kabugao/i }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "harness-forward" }));
    await waitFor(() => expect(targets).toContain("barangay-clearance"));
    expect(document.activeElement?.id).toBe("barangay-clearance");
  });

  it("FIL lang attribute persists across reload/deep link and switches back", async () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    const user = userEvent.setup();
    renderAt("/");
    await user.click(screen.getByRole("button", { name: "FIL" }));
    expect(document.documentElement.lang).toBe("fil");
    cleanup();
    // Simulate reload: prerendered HTML says lang="en" again, stored choice
    // is still fil — mounting must re-sync the attribute to the content.
    document.documentElement.lang = "en";
    renderAt("/pondo");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Pondo ng bayan/i);
    await waitFor(() => expect(document.documentElement.lang).toBe("fil"));
    await user.click(screen.getByRole("button", { name: "EN" }));
    expect(document.documentElement.lang).toBe("en");
  });

  it("stored / ?lang=fil choice syncs html lang before hydration (fresh module)", async () => {
    window.localStorage.setItem("betterkabugao-lang", "fil");
    document.documentElement.lang = "en";
    vi.resetModules();
    const fresh = await import("./lib/language");
    expect(fresh.syncDocumentLanguage()).toBe("fil");
    expect(document.documentElement.lang).toBe("fil");

    window.localStorage.setItem("betterkabugao-lang", "en");
    window.history.pushState(null, "", "/pondo?lang=fil");
    document.documentElement.lang = "en";
    vi.resetModules();
    const fresh2 = await import("./lib/language");
    expect(fresh2.syncDocumentLanguage()).toBe("fil");
    expect(document.documentElement.lang).toBe("fil");
    window.history.pushState(null, "", "/");
    document.documentElement.lang = "en";
  });

  it("Dibagat page carries the archival photo; home hero + Explore show it, /explore once", () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    renderAt("/government/barangays/dibagat");
    const main = screen.getByRole("main");
    expect(main.textContent).toContain("1408104006");
    expect(main.textContent).toContain("701");
    const img = within(main).getByRole("img", { name: /Apayao River.*Dibagat/i });
    expect(img).toHaveAttribute("src", expect.stringContaining("dibagat-river"));
    expect(main.textContent).toMatch(/Archival photograph by Andrew Garnett, June 2006/i);
    cleanup();

    renderAt("/");
    // V3.1: hero photograph + homepage Explore section photograph.
    expect(
      document.querySelectorAll('img[src*="dibagat-river"]'),
    ).toHaveLength(2);
    expect(screen.getByRole("link", { name: /View place guide/i })).toHaveAttribute(
      "href",
      "/explore/dibagat-river/",
    );
    expect(screen.getByRole("link", { name: /Find Dibagat in the directory/i })).toBeInTheDocument();
    cleanup();

    renderAt("/explore");
    expect(document.querySelectorAll('img[src*="dibagat-river"]')).toHaveLength(1);
    expect(screen.getByRole("main").textContent).toMatch(/Andrew Garnett, June 2006/i);
  });

  it("map does not load Leaflet/tiles until near the viewport", async () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    let observerCallback: IntersectionObserverCallback | null = null;
    class MockObserver {
      constructor(callback: IntersectionObserverCallback) {
        observerCallback = callback;
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal("IntersectionObserver", MockObserver);
    renderAt("/government/barangays/dibagat");
    expect(screen.getByText(/loads as you scroll to it/i)).toBeInTheDocument();
    expect(document.querySelector(".leaflet-container")).toBeNull();
    // List/fallback destinations work without the map.
    expect(screen.getAllByRole("link", { name: /View on map/i }).length).toBeGreaterThan(0);

    act(() => {
      observerCallback?.(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
    });
    expect(await screen.findByText(/Loading the interactive map/i)).toBeInTheDocument();
  });
});
