import { Route, Routes } from "react-router-dom";
import { EmergencyPage } from "./pages/EmergencyPage";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { BarangayDetailPage } from "./pages/BarangayDetailPage";
import { BarangaysPage } from "./pages/BarangaysPage";
import { HomePage } from "./pages/HomePage";
import { OfficialsPage } from "./pages/OfficialsPage";
import { ScrollManager } from "./components/ScrollManager";
import { SearchOverlay } from "./components/SearchOverlay";
import { SitemapPage } from "./pages/SitemapPage";
import { StatisticsPage } from "./pages/StatisticsPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ExplorePage, PondoPage, ServicesPage } from "./pages/FieldGuidePages";
import { DibagatRiverPage } from "./pages/DibagatRiverPage";
import {
  AboutPage,
  GovernmentPage,
  NotFoundPage,
  SearchPage,
  TransparencyPage,
} from "./pages/SimplePages";

export function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <ScrollManager />
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/government" element={<GovernmentPage />} />
          <Route path="/government/officials" element={<OfficialsPage />} />
          <Route path="/government/barangays" element={<BarangaysPage />} />
          <Route path="/government/barangays/:slug" element={<BarangayDetailPage />} />
          <Route path="/emergency" element={<EmergencyPage />} />
          <Route path="/statistics" element={<StatisticsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/transparency" element={<TransparencyPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/explore/dibagat-river" element={<DibagatRiverPage />} />
          <Route path="/pondo" element={<PondoPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/sitemap" element={<SitemapPage />} />
          {/* No bare catch-all like /:slug — a real 404 must stay reachable. */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
      <SearchOverlay />
    </>
  );
}
