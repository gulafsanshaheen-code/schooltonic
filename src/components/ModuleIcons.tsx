import type { ReactElement, SVGProps } from 'react';

export type ModuleIconName =
  | 'administration' | 'configuration' | 'staffs' | 'students' | 'documents' | 'reports'
  | 'sms' | 'security' | 'cms' | 'payroll' | 'leave' | 'hostel' | 'library'
  | 'accounting' | 'transport' | 'inventory' | 'frontDesk';

/* Flat icons on a 48 × 48 grid, drawn for School Tonic in the brand palette. */
const G = 'var(--color-green)';
const GD = 'var(--color-green-dark)';
const P = 'var(--color-pink)';
const B = 'var(--color-blue)';
const BD = 'var(--color-blue-dark)';
const O = 'var(--color-orange)';
const OD = 'var(--color-orange-dark)';
const PU = 'var(--color-purple)';
const PUD = 'var(--color-purple-dark)';

const icons: Record<ModuleIconName, ReactElement> = {
  administration: (
    <>
      <rect x="8" y="8" width="16" height="16" rx="4" fill="var(--color-lime)" />
      <rect x="26" y="8" width="14" height="16" rx="4" fill={B} />
      <rect x="8" y="26" width="16" height="14" rx="4" fill={O} />
      <rect x="26" y="26" width="14" height="14" rx="4" fill={PU} />
    </>
  ),
  configuration: (
    <>
      <circle cx="24" cy="24" r="12" fill={PUD} />
      <circle cx="24" cy="24" r="4.5" fill="#fff" />
      <rect x="21" y="5" width="6" height="8" rx="2" fill={PUD} />
      <rect x="21" y="35" width="6" height="8" rx="2" fill={PUD} />
      <rect x="5" y="21" width="8" height="6" rx="2" fill={PUD} />
      <rect x="35" y="21" width="8" height="6" rx="2" fill={PUD} />
    </>
  ),
  staffs: (
    <>
      <circle cx="17" cy="16" r="6" fill={O} />
      <path d="M5 40c0-7 5-11 12-11s12 4 12 11z" fill={O} />
      <circle cx="32" cy="18" r="5" fill={B} />
      <path d="M23 40c0-6 4-9 9-9s9 3 9 9z" fill={B} />
    </>
  ),
  students: (
    <>
      <path d="M24 9 44 19 24 29 4 19z" fill={PUD} />
      <path d="M12 24v9c0 4 6 7 12 7s12-3 12-7v-9l-12 6z" fill={P} />
      <path d="M40 20v10" stroke={PUD} strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  documents: (
    <>
      <path d="M12 6h16l10 10v26H12z" fill={B} />
      <path d="M28 6v10h10z" fill={BD} />
      <rect x="17" y="24" width="14" height="3" rx="1.5" fill="#fff" />
      <rect x="17" y="31" width="10" height="3" rx="1.5" fill="#fff" />
    </>
  ),
  reports: (
    <>
      <rect x="7" y="26" width="8" height="16" rx="2" fill={O} />
      <rect x="20" y="16" width="8" height="26" rx="2" fill={OD} />
      <rect x="33" y="8" width="8" height="34" rx="2" fill={O} />
    </>
  ),
  sms: (
    <>
      <path d="M6 12c0-2.2 1.8-4 4-4h28c2.2 0 4 1.8 4 4v18c0 2.2-1.8 4-4 4H20l-9 7v-7h-1c-2.2 0-4-1.8-4-4z" fill={G} />
      <circle cx="16" cy="21" r="2.5" fill="#fff" />
      <circle cx="24" cy="21" r="2.5" fill="#fff" />
      <circle cx="32" cy="21" r="2.5" fill="#fff" />
    </>
  ),
  security: (
    <>
      <path d="M24 5 40 11v12c0 10-7 17-16 20C15 40 8 33 8 23V11z" fill={PU} />
      <circle cx="24" cy="22" r="4" fill="#fff" />
      <rect x="22.5" y="24" width="3" height="8" rx="1.5" fill="#fff" />
    </>
  ),
  cms: (
    <>
      <rect x="5" y="9" width="38" height="30" rx="5" fill={P} />
      <rect x="5" y="9" width="38" height="8" rx="4" fill={P} opacity="0.55" />
      <rect x="11" y="23" width="26" height="3" rx="1.5" fill="#fff" />
      <rect x="11" y="30" width="16" height="3" rx="1.5" fill="#fff" />
    </>
  ),
  payroll: (
    <>
      <rect x="4" y="13" width="40" height="22" rx="4" fill={G} />
      <circle cx="24" cy="24" r="6" fill={GD} />
      <circle cx="11" cy="24" r="2.5" fill={GD} />
      <circle cx="37" cy="24" r="2.5" fill={GD} />
    </>
  ),
  leave: (
    <>
      <rect x="6" y="10" width="36" height="32" rx="5" fill={O} />
      <rect x="6" y="10" width="36" height="9" rx="4.5" fill={OD} />
      <rect x="14" y="5" width="4" height="10" rx="2" fill={OD} />
      <rect x="30" y="5" width="4" height="10" rx="2" fill={OD} />
      <path d="M16 30l5 5 11-11" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  hostel: (
    <>
      <path d="M24 6 42 20v22H6V20z" fill={B} />
      <rect x="19" y="28" width="10" height="14" rx="2" fill={BD} />
      <rect x="11" y="24" width="5" height="5" rx="1" fill="#fff" />
      <rect x="32" y="24" width="5" height="5" rx="1" fill="#fff" />
    </>
  ),
  library: (
    <>
      <rect x="6" y="10" width="8" height="30" rx="2" fill={PU} />
      <rect x="16" y="8" width="8" height="32" rx="2" fill={PUD} />
      <rect x="26" y="12" width="8" height="28" rx="2" fill={PU} />
      <path d="M36 12l8 3-6 27-8-3z" fill={PUD} />
    </>
  ),
  accounting: (
    <>
      <rect x="8" y="6" width="32" height="36" rx="4" fill={G} />
      <rect x="14" y="14" width="20" height="3" rx="1.5" fill="#fff" />
      <rect x="14" y="22" width="20" height="3" rx="1.5" fill="#fff" />
      <rect x="14" y="30" width="12" height="3" rx="1.5" fill={O} />
    </>
  ),
  transport: (
    <>
      <rect x="6" y="8" width="36" height="28" rx="6" fill={B} />
      <rect x="11" y="13" width="26" height="9" rx="2" fill="#fff" />
      <circle cx="14" cy="38" r="4.5" fill={BD} />
      <circle cx="34" cy="38" r="4.5" fill={BD} />
    </>
  ),
  inventory: (
    <>
      <path d="M24 5 41 14v20L24 43 7 34V14z" fill={O} />
      <path d="M24 5 41 14 24 23 7 14z" fill={OD} opacity="0.8" />
      <path d="M24 23v20" stroke={OD} strokeWidth="2" />
    </>
  ),
  frontDesk: (
    <>
      <path d="M24 6c-7 0-12 5-12 12v9l-4 6h32l-4-6v-9c0-7-5-12-12-12z" fill={P} />
      <rect x="20" y="36" width="8" height="4" rx="2" fill={P} />
    </>
  ),
};

/** One module icon. Pass the name from content/modules.ts. */
export function ModuleIcon({ name, ...rest }: { name: ModuleIconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" {...rest}>
      {icons[name]}
    </svg>
  );
}
