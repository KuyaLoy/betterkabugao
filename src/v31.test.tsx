import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";
import { setLanguage } from "./lib/language";
import { searchSite } from "./lib/search";
import { ALL_PATHS, auditSitemap, metaFor } from "./lib/seo";

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

afterEach(() => {
  cleanup();
  setLanguage("en");
  vi.unstubAllGlobals();
});

describe("V3.1 header + hero", () => {
  it("header uses the original lockup image, independent label, EN/FIL, one 911", () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    renderAt("/");
    const banner = screen.getByRole("banner");
    const logo = banner.querySelector('img[src="/brand/betterkabugao-logo.svg"]');
    expect(logo).not.toBeNull();
    expect(logo).toHaveAttribute("width", "469");
    expect(logo).toHaveAttribute("height", "160");
    // No recreated wordmark text in the header.
    expect(banner.querySelector(".fg-wordmark")).toBeNull();
    expect(within(banner).getByText(/Not the official website/i)).toBeInTheDocument();
    expect(within(banner).getByRole("button", { name: "EN" })).toBeInTheDocument();
    expect(within(banner).getByRole("button", { name: "FIL" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /Emergency 911/i })).toHaveLength(1);
    expect(within(banner).getByRole("navigation", { name: /Main/i })).toBeInTheDocument();
  });

  it("hero order: headline, one line, search, four compact links, then photo", () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    renderAt("/");
    const main = screen.getByRole("main");
    const h1 = within(main).getByRole("heading", { level: 1 });
    const search = within(main).getByLabelText(/What do you need today/i);
    const shortcuts = within(main).getByRole("navigation", { name: /Start here/i });
    const links = within(shortcuts).getAllByRole("link");
    expect(links.map((l) => l.getAttribute("href"))).toEqual([
      "/services",
      "/government/barangays",
      "/pondo",
      "/explore",
    ]);
    expect(links.map((l) => l.textContent)).toEqual([
      "Services→",
      "Barangays→",
      "Pondo at Proyekto→",
      "Explore→",
    ]);
    const heroPhoto = main.querySelector(".v31-hero-media img");
    expect(heroPhoto).not.toBeNull();
    // DOM order guarantees search is before/within, never after the image.
    const follows = (a: Element, b: Element) =>
      Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    expect(follows(h1, search)).toBe(true);
    expect(follows(search, shortcuts)).toBe(true);
    expect(follows(shortcuts, heroPhoto as Element)).toBe(true);
    expect(main.textContent).toMatch(/Andrew Garnett, June 2006/);
  });

  it("search Dibagat keeps the barangay first; Dibagat River finds the place guide", () => {
    expect(searchSite("Dibagat")[0]).toMatchObject({
      kind: "Barangay",
      path: "/government/barangays/dibagat",
    });
    expect(searchSite("Dibagat River")[0]).toMatchObject({
      path: "/explore/dibagat-river/",
    });
  });
});

describe("V3.1 Explore section + place detail", () => {
  it("homepage Explore section sits after the civic blocks and links the guide", () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    renderAt("/");
    const main = screen.getByRole("main");
    const text = main.textContent ?? "";
    expect(text.indexOf("Find your barangay.")).toBeLessThan(
      text.indexOf("Dibagat, where the river bends."),
    );
    expect(text.indexOf("Dibagat, where the river bends.")).toBeLessThan(
      text.indexOf("Who to call, calmly listed."),
    );
    expect(screen.getByRole("link", { name: /View place guide/i })).toHaveAttribute(
      "href",
      "/explore/dibagat-river/",
    );
  });

  it("place detail: name, barangay, why, credited dated photo, Before you go", async () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    const user = userEvent.setup();
    renderAt("/explore/dibagat-river/");
    const main = screen.getByRole("main");
    expect(within(main).getByRole("heading", { level: 1, name: "Dibagat River" })).toBeInTheDocument();
    expect(main.textContent).toContain("Barangay Dibagat");
    expect(main.textContent).toContain("701");
    expect(main.textContent).toMatch(/Andrew Garnett, June 2006/);
    expect(within(main).getByRole("heading", { name: /Before you go/i })).toBeInTheDocument();
    expect(main.textContent).toMatch(/Access is unverified/i);
    expect(main.textContent).toMatch(/no directions, opening hours, fees or map pin/i);
    // No invented visitor logistics: no clock times, no peso fees, no map pin link.
    expect(main.textContent).not.toMatch(/\b\d{1,2}:\d{2}\s?(am|pm)\b/i);
    expect(main.textContent).not.toMatch(/₱\s?\d/);
    expect(main.querySelector('a[href*="google.com/maps"]')).toBeNull();
    expect(main.querySelector('a[href*="openstreetmap"]')).toBeNull();

    await user.click(screen.getByRole("button", { name: "FIL" }));
    expect(within(main).getByRole("heading", { name: /Bago ka pumunta/i })).toBeInTheDocument();
    expect(main.textContent).toMatch(/Hindi pa beripikado ang access/i);
  });

  it("route is prerendered, in the sitemap audit, and carries its own meta", () => {
    expect(ALL_PATHS).toContain("/explore/dibagat-river");
    expect(auditSitemap()).toEqual({ missing: [], duplicates: [] });
    const meta = metaFor("/explore/dibagat-river/");
    expect(meta.title).toMatch(/Dibagat River/);
    expect(meta.description).toMatch(/Access is unverified/);
    expect(meta.breadcrumbs.map((b) => b.label)).toEqual([
      "Home",
      "Explore Kabugao",
      "Dibagat River",
    ]);
  });
});
