import { brand } from '../content/site';

const ARCS = [
  { d: 'M11.19 9.12A14 14 0 0 1 28.81 9.12', color: 'var(--color-green)' },
  { d: 'M30.88 11.19A14 14 0 0 1 30.88 28.81', color: 'var(--color-blue)' },
  { d: 'M28.81 30.88A14 14 0 0 1 11.19 30.88', color: 'var(--color-orange)' },
  { d: 'M9.12 28.81A14 14 0 0 1 9.12 11.19', color: 'var(--color-pink)' },
];

/** Placeholder brand mark: a four-colour loop. */
export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" focusable="false" className={className}>
      <g fill="none" strokeWidth="8">
        {ARCS.map((arc) => (
          <path key={arc.d} d={arc.d} stroke={arc.color} />
        ))}
      </g>
    </svg>
  );
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={36} className="shrink-0 max-2xl:h-[31px] max-2xl:w-[31px]" />
      <span className="font-heading text-[31px] leading-none font-semibold tracking-[-0.045em] text-black max-2xl:text-[26px]">
        {brand.name}
      </span>
    </span>
  );
}
