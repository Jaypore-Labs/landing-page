import Link from "next/link";

export type ComplianceMark = "HIPAA" | "SOC 2" | "GDPR";

// Our own readiness marks. Deliberately NOT the AICPA SOC seal (licensed to
// audited firms only); HIPAA and GDPR have no official logo. Every badge says
// "Readiness" so it can't be read as a certification.
const icons: Record<ComplianceMark, React.ReactNode> = {
  // shield with a medical cross
  HIPAA: (
    <>
      <path d="M60 26 L78 33 V47 C78 58 70 65 60 69 C50 65 42 58 42 47 V33 Z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M56.5 39 H63.5 V44.5 H69 V51.5 H63.5 V57 H56.5 V51.5 H51 V44.5 H56.5 Z" fill="var(--accent)" />
    </>
  ),
  // shield with a check
  "SOC 2": (
    <>
      <path d="M60 26 L78 33 V47 C78 58 70 65 60 69 C50 65 42 58 42 47 V33 Z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M51.5 47.5 L57.5 53.5 L69 41.5" fill="none" stroke="var(--accent)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // padlock with a keyhole
  GDPR: (
    <>
      <path d="M51 44 V38 C51 33 55 29.5 60 29.5 C65 29.5 69 33 69 38 V44" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="45" y="44" width="30" height="24" rx="3" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="60" cy="53.5" r="3.2" fill="var(--accent)" />
      <path d="M58.6 55.5 H61.4 L62.2 61.5 H57.8 Z" fill="var(--accent)" />
    </>
  ),
};

export function ComplianceBadge({
  mark,
  size = 96,
  className = "",
}: {
  mark: ComplianceMark;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      role="img"
      aria-label={`${mark} readiness`}
      className={`shrink-0 text-ink ${className}`}
    >
      <circle cx="60" cy="60" r="57" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
      {icons[mark]}
      <text x="60" y="88" textAnchor="middle" fontSize="15" fontWeight="700" letterSpacing="0.5" fill="currentColor" fontFamily="inherit">
        {mark}
      </text>
      <text x="60" y="100" textAnchor="middle" fontSize="7.5" fontWeight="600" letterSpacing="1.8" fill="currentColor" fillOpacity="0.7" fontFamily="inherit">
        READINESS
      </text>
    </svg>
  );
}

const ALL: ComplianceMark[] = ["HIPAA", "SOC 2", "GDPR"];

/** Row of readiness badges linking to the compliance section. */
export function ComplianceBadgeRow({
  marks = ALL,
  size = 72,
  href = "/services#compliance",
  className = "",
  badgeClassName = "",
}: {
  marks?: readonly ComplianceMark[];
  size?: number;
  href?: string;
  className?: string;
  badgeClassName?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={`Compliance readiness: ${marks.join(", ")}`}
      className={`inline-flex flex-wrap items-center gap-3 transition-opacity hover:opacity-85 ${className}`}
    >
      {marks.map((m) => (
        <ComplianceBadge key={m} mark={m} size={size} className={badgeClassName} />
      ))}
    </Link>
  );
}
