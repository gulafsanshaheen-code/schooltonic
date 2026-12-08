import { useId, type ReactNode } from 'react';

/**
 * Fictional school-district marks drawn for this project (the real site shows
 * customer logos). They inherit `currentColor`, so the strip sets one colour.
 */

function RingText({ id, text, r = 31, size = 6.4 }: { id: string; text: string; r?: number; size?: number }) {
  return (
    <>
      <defs>
        <path id={id} d={`M40 ${40 + r}a${r} ${r} 0 1 1 .01 0`} />
      </defs>
      <text fontSize={size} fontWeight="700" letterSpacing="1.4" fill="currentColor" style={{ fontFamily: 'var(--font-body)' }}>
        <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">
          {text}
        </textPath>
      </text>
    </>
  );
}

function Seal({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 80 80" height="80" role="img" aria-label={label} className="h-20 w-auto max-ph:h-[60px]">
      <circle cx="40" cy="40" r="38.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="40" cy="40" r="25" fill="none" stroke="currentColor" strokeWidth="1.2" />
      {children}
    </svg>
  );
}

function CedarValley() {
  const id = useId();
  return (
    <Seal label="Cedar Valley Unified School District">
      <RingText id={id} text="CEDAR VALLEY UNIFIED · EST. 1921 ·" />
      <path d="M40 22l-9 13h5l-7 10h7l-6 9h20l-6-9h7l-7-10h5Z" fill="currentColor" />
      <rect x="38.5" y="54" width="3" height="5" fill="currentColor" />
    </Seal>
  );
}

function MapleRidge() {
  const id = useId();
  return (
    <Seal label="Maple Ridge Independent School District">
      <RingText id={id} text="MAPLE RIDGE ISD · LEARN · GROW ·" />
      <path
        d="M40 23l3 7 5-3-1 8 6-1-4 6 3 2-9 3 1 6h-8l1-6-9-3 3-2-4-6 6 1-1-8 5 3Z"
        fill="currentColor"
      />
      <path d="M40 51v8" stroke="currentColor" strokeWidth="1.6" />
    </Seal>
  );
}

function SummitCounty() {
  const id = useId();
  return (
    <Seal label="Summit County Schools">
      <RingText id={id} text="SUMMIT COUNTY SCHOOLS · 1958 ·" />
      <path d="M22 52l11-16 6 8 5-7 14 15Z" fill="currentColor" />
      <path d="M30.5 39.6l2.5-3.6 3 4" fill="none" stroke="var(--marquee-bg, #224b17)" strokeWidth="1.4" />
      <circle cx="49" cy="29" r="3.2" fill="currentColor" />
    </Seal>
  );
}

function HarborPoint() {
  return (
    <svg viewBox="0 0 150 60" height="60" role="img" aria-label="Harbor Point Public Schools" className="h-[60px] w-auto max-ph:h-[46px]">
      <path d="M15 12l5-6 5 6v34H15Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M15 22h10M15 32h10" stroke="currentColor" strokeWidth="2" />
      <path d="M6 52c4-3 8-3 12 0s8 3 12 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <text x="40" y="32" fontSize="17" fontWeight="800" letterSpacing="-.3" fill="currentColor" style={{ fontFamily: 'var(--font-heading)' }}>
        HARBOR POINT
      </text>
      <text x="41" y="46" fontSize="8.5" fontWeight="600" letterSpacing="2.2" fill="currentColor" style={{ fontFamily: 'var(--font-body)' }}>
        PUBLIC SCHOOLS
      </text>
    </svg>
  );
}

function NorthLake() {
  return (
    <svg viewBox="0 0 130 64" height="64" role="img" aria-label="North Lake School District 118" className="h-16 w-auto max-ph:h-12">
      <text x="2" y="30" fontSize="12" fontWeight="700" letterSpacing="1" fill="currentColor" style={{ fontFamily: 'var(--font-body)' }}>
        NORTH
      </text>
      <text x="2" y="45" fontSize="12" fontWeight="700" letterSpacing="1" fill="currentColor" style={{ fontFamily: 'var(--font-body)' }}>
        LAKE
      </text>
      <path d="M2 52c6-3 12-3 18 0s12 3 18 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="56" y1="14" x2="56" y2="54" stroke="currentColor" strokeWidth="1.2" />
      <text x="64" y="22" fontSize="7" fontWeight="600" letterSpacing="2" fill="currentColor" style={{ fontFamily: 'var(--font-body)' }}>
        DISTRICT
      </text>
      <text x="62" y="52" fontSize="32" fontWeight="500" fill="currentColor" style={{ fontFamily: 'var(--font-heading)' }}>
        118
      </text>
    </svg>
  );
}

function Riverbend() {
  return (
    <svg viewBox="0 0 70 80" height="80" role="img" aria-label="Riverbend Independent School District" className="h-20 w-auto max-ph:h-[60px]">
      <path d="M35 3l29 9v22c0 20-12 33-29 43C18 67 6 54 6 34V12Z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M15 40c5-4 10-4 15 0s10 4 15 0 7-3 10-1M15 49c5-4 10-4 15 0s10 4 15 0 7-3 10-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <text x="35" y="29" fontSize="9.5" fontWeight="800" textAnchor="middle" letterSpacing=".5" fill="currentColor" style={{ fontFamily: 'var(--font-heading)' }}>
        RIVERBEND
      </text>
      <text x="35" y="63" fontSize="7" fontWeight="700" textAnchor="middle" letterSpacing="2" fill="currentColor" style={{ fontFamily: 'var(--font-body)' }}>
        ISD
      </text>
    </svg>
  );
}

function PineHollow() {
  return (
    <svg viewBox="0 0 84 80" height="80" role="img" aria-label="Pine Hollow Unified School District" className="h-20 w-auto max-ph:h-[60px]">
      <rect x="6" y="4" width="72" height="72" rx="20" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M42 13l-10 15h6l-8 11h7l-8 10h26l-8-10h7l-8-11h6Z" fill="currentColor" />
      <text x="42" y="64" fontSize="8.4" fontWeight="800" textAnchor="middle" letterSpacing="1" fill="currentColor" style={{ fontFamily: 'var(--font-body)' }}>
        PINE HOLLOW
      </text>
    </svg>
  );
}

function Lakeshore() {
  return (
    <svg viewBox="0 0 150 56" height="56" role="img" aria-label="Lakeshore Academy" className="h-14 w-auto max-ph:h-11">
      <text x="75" y="30" fontSize="27" fontStyle="italic" fontWeight="600" textAnchor="middle" letterSpacing="-.8" fill="currentColor" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
        Lakeshore
      </text>
      <line x1="30" y1="39" x2="120" y2="39" stroke="currentColor" strokeWidth="1" />
      <text x="75" y="51" fontSize="8" fontWeight="700" textAnchor="middle" letterSpacing="4" fill="currentColor" style={{ fontFamily: 'var(--font-body)' }}>
        ACADEMY
      </text>
    </svg>
  );
}

export const districtSeals = [CedarValley, HarborPoint, MapleRidge, NorthLake, Riverbend, SummitCounty, PineHollow, Lakeshore];
