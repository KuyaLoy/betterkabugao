import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { syncDocumentLanguage } from "./lib/language";
import "./styles.css";

// A stored FIL choice must set <html lang="fil"> before first paint of the
// hydrated tree, not only when the toggle is clicked.
syncDocumentLanguage();

const root = document.getElementById("root");

if (!root) {
  throw new Error("BetterKabugao root element was not found");
}

const tree = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Pages are prerendered to static HTML at build time, so hydrate rather than
// re-render. `npm run dev` serves an empty shell, so fall back to createRoot.
if (root.hasChildNodes()) {
  hydrateRoot(root, tree);
} else {
  createRoot(root).render(tree);
}
