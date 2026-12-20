import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";
import { setLanguage } from "./lib/language";
function renderAt(path: string) { return render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>); }
afterEach(() => { cleanup(); setLanguage("en"); vi.unstubAllGlobals(); });
describe("V3.2 portal", () => {
  it("menu button expands, Escape closes and restores focus", async () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    const user = userEvent.setup(); renderAt("/");
    const btn = screen.getByRole("button", { name: /Menu/i });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    await user.click(btn);
    expect(screen.getByRole("button", { name: /Close menu/i })).toHaveAttribute("aria-expanded", "true");
    const nav = screen.getByRole("navigation", { name: /Menu/i });
    for (const label of ["Search","Services","Barangays","Funds & Projects","Explore","Hotlines","Officials","About"])
      expect(within(nav).getByRole("link", { name: label })).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: /Menu/i })).toHaveFocus();
  });
  it("homepage is front door: photo once, no directory/contacts/sources dump", () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {}))); renderAt("/");
    expect(document.querySelectorAll('img[src*="dibagat-river"]')).toHaveLength(1);
    const main = screen.getByRole("main");
    expect(main.textContent).not.toContain("Who to call, calmly listed");
    expect(main.textContent).toContain("National · DPWH appropriation");
    expect(screen.getByRole("link", { name: /View place story/i })).toHaveAttribute("href", "/explore/dibagat-river/");
    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByText(/Find information/)).toBeInTheDocument();
    expect(within(footer).getByText(/About this project/)).toBeInTheDocument();
    expect((footer.textContent?.match(/not the official website/gi) ?? []).length).toBe(1);
  });
  it("explore landing links story; services anchors split", () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {}))); renderAt("/explore");
    expect(screen.getByRole("link", { name: /View place story/i })).toHaveAttribute("href", "/explore/dibagat-river/");
    cleanup(); renderAt("/services");
    expect(document.getElementById("psa-copy")).not.toBeNull();
    expect(document.getElementById("local-registration")).not.toBeNull();
    expect(screen.getAllByRole("link", { name: /psa\.gov\.ph\/birth-certificate/i }).length).toBeGreaterThan(0);
  });
});
