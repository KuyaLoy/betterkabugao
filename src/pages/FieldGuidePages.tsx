import { ExploreStory, PondoSection, ServicesSection, SourcesSection } from "../components/FieldGuide";

/** /services — PSA copy vs LCRO decision route, clearance, business permit. */
export function ServicesPage() {
  return (
    <>
      <ServicesSection headingLevel={1} />
      <SourcesSection />
    </>
  );
}

/** /pondo — three typed, separate, never-summed money records. */
export function PondoPage() {
  return (
    <>
      <PondoSection headingLevel={1} />
      <SourcesSection />
    </>
  );
}

/** /explore — one Dibagat story, archival photo, no tourism listings yet. */
export function ExplorePage() {
  return (
    <>
      <ExploreStory headingLevel={1} />
      <SourcesSection />
    </>
  );
}
