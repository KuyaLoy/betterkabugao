/**
 * BetterKabugao icon set — hand-drawn for this project, not an icon font
 * and not a generic library set.
 *
 * Design language: the Apayao river bend, Cordillera ridgelines and the
 * three-ray sunrise echoed from the brand mark (without redrawing its
 * test-pinned geometry). One 24×24 grid, 1.8 stroke, round caps/joins,
 * currentColor, always decorative (aria-hidden) — meaning is carried by
 * the text beside the icon, never by the icon alone.
 */

type IconProps = { className?: string };

function Base({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/** River bend between banks — the Dibagat/Apayao river. */
export function RiverIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3 5c4 0 4 3.5 8 3.5S17 5 21 5" />
      <path d="M3 11c4 0 4 3.5 8 3.5s6-3.5 10-3.5" />
      <path d="M3 17c4 0 4 3.5 8 3.5s6-3.5 10-3.5" />
    </Base>
  );
}

/** Cordillera ridgeline with a river notch. */
export function RidgeIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M2.5 19.5 8 8l3.5 5L15 7l6.5 12.5Z" />
      <path d="M8 8 9.8 11.2M15 7l1.6 3" />
    </Base>
  );
}

/** Three-ray sunrise over a ridge — echoes the brand mark's rays. */
export function SunriseIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 3v3M5.6 5.6l2.1 2.1M18.4 5.6l-2.1 2.1" />
      <path d="M7 16a5 5 0 0 1 10 0" />
      <path d="M2.5 20h19M6 16.5 3.5 20M18 16.5 20.5 20" />
    </Base>
  );
}

/** House on the riverbank — residents. */
export function ResidentIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6.5 10v7h11v-7" />
      <path d="M10 17v-4h4v4" />
      <path d="M3 20.5c3 0 3 1.2 6 1.2s3-1.2 6-1.2 3 1.2 6 1.2" />
    </Base>
  );
}

/** Sari-sari storefront awning — business. */
export function BusinessIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 9.5 5.5 4h13L20 9.5" />
      <path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0" />
      <path d="M5.5 12.5V20h13v-7.5" />
      <path d="M9.5 20v-4.5h5V20" />
    </Base>
  );
}

/** Trail switchback up a ridge — visitors. */
export function VisitorIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3 20.5 10 6l3 4.5L16.5 5 21 20.5Z" />
      <path d="M6.5 20.5c1.8-1.6 4.4-1.2 5-3.2.5-1.8-1.6-2.6-.8-4.4" strokeDasharray="0.1 3.2" strokeWidth="2.2" />
    </Base>
  );
}

/** Letter home over the ridge — family abroad. */
export function FamilyAbroadIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3" y="7" width="18" height="12" rx="1.5" />
      <path d="m3.5 8 8.5 6 8.5-6" />
      <path d="M8.5 4.5h7" />
    </Base>
  );
}

/** Official document with a seal ribbon. */
export function DocumentIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M6 3h8l4 4v14H6Z" />
      <path d="M14 3v4h4" />
      <path d="M9 10h6M9 13.5h6" />
      <circle cx="15.5" cy="17.5" r="2.2" />
      <path d="m14.6 19.3-.7 2.2 1.6-1 1.6 1-.7-2.2" />
    </Base>
  );
}

/** Deadline calendar with a marked day. */
export function CalendarIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3.5" y="5" width="17" height="16" rx="1.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <circle cx="12" cy="15.5" r="2.4" />
      <path d="M12 14v1.5l1.2.8" />
    </Base>
  );
}

/** Open-data download into a tray. */
export function DownloadIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 3v11M7.5 10 12 14.5 16.5 10" />
      <path d="M4 17v2.5A1.5 1.5 0 0 0 5.5 21h13A1.5 1.5 0 0 0 20 19.5V17" />
    </Base>
  );
}

/** Ballot dropped into a box. */
export function BallotIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M8 3h8v7H8Z" />
      <path d="m10 6 1.4 1.4L14.5 4.5" />
      <path d="M4 12h16l-1.5 8.5h-13Z" />
      <path d="M9.5 12h5" />
    </Base>
  );
}

/** Schoolhouse with a flag. */
export function SchoolIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 3v4M12 3h4l-1.2 1.6L16 6.2h-4" />
      <path d="m3.5 11 8.5-4 8.5 4" />
      <path d="M5.5 11v8h13v-8" />
      <path d="M10 19v-4.5h4V19M8 13.5h.01M16 13.5h.01" strokeWidth="2.2" />
    </Base>
  );
}

/** Telephone handset with signal arcs — hotlines. */
export function HotlineIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M5 4h4l1.8 4.5L8 10.5a12.5 12.5 0 0 0 5.5 5.5l2-2.8L20 15v4a1.8 1.8 0 0 1-2 1.8A16.5 16.5 0 0 1 3.2 6 1.8 1.8 0 0 1 5 4Z" />
      <path d="M15.5 3.5a6 6 0 0 1 5 5M15.5 6.8a2.8 2.8 0 0 1 2.3 2.3" />
    </Base>
  );
}

/** Counted people as a rising ridge-line of figures — statistics. */
export function CountIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3.5 20.5h17" />
      <path d="M6 20.5v-5M10.5 20.5v-8M15 20.5V9.5M19.5 20.5V5.5" />
      <circle cx="6" cy="12.8" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="10.5" cy="9.8" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="19.5" cy="2.8" r="1.1" fill="currentColor" stroke="none" />
    </Base>
  );
}
