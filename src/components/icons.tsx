import type { CSSProperties, SVGProps } from 'react';
import { Building2, CheckCheck, Megaphone, MessageSquareText, PanelsTopLeft, Sparkles } from 'lucide-react';
import type { FeatureIconName, Tone } from '../content/site';

/** The house squircle (22×22 box). Also used as a CSS mask in index.css. */
export const SQUIRCLE = 'M0 11C0 1.6 1.6 0 11 0s11 1.6 11 11-1.6 11-11 11S0 20.4 0 11Z';

type IconProps = SVGProps<SVGSVGElement>;

/**
 * Squircle with an arrow. Colours come from CSS custom properties so hover
 * states can swap them: --sq (fill), --sq-stroke (outline), --sq-arrow.
 */
export function SquircleArrow({ className, style, ...rest }: IconProps) {
  return (
    <svg viewBox="0 0 22 22" aria-hidden="true" focusable="false" className={className} style={style} {...rest}>
      <path
        d={SQUIRCLE}
        transform="translate(.4 .4) scale(.964)"
        style={{ fill: 'var(--sq, #000)', stroke: 'var(--sq-stroke, transparent)', strokeWidth: 0.8 }}
      />
      <path
        d="M6.9 11h7.6M11.2 7.6l3.4 3.4-3.4 3.4"
        fill="none"
        strokeWidth="1.5"
        strokeLinecap="square"
        style={{ stroke: 'var(--sq-arrow, #fff)' }}
      />
    </svg>
  );
}

/** Bigger 43×44 variant for slider controls. */
export function SquircleArrowLarge({ direction = 'next' }: { direction?: 'prev' | 'next' }) {
  return (
    <svg
      viewBox="0 0 22 22"
      width="43"
      height="44"
      aria-hidden="true"
      focusable="false"
      style={direction === 'prev' ? { transform: 'rotate(180deg)' } : undefined}
    >
      <path d={SQUIRCLE} style={{ fill: 'var(--sq)' }} />
      <path
        d="M7.4 11h6.9M11.3 8.1l2.9 2.9-2.9 2.9"
        fill="none"
        strokeWidth=".7"
        strokeLinecap="square"
        style={{ stroke: 'var(--sq-arrow)' }}
      />
    </svg>
  );
}

export function Chevron({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 10 6" width="10" height="6" aria-hidden="true" focusable="false" className={className}>
      <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

const featureIcons = {
  engagement: { Icon: Building2, tone: 'pink' },
  attendance: { Icon: CheckCheck, tone: 'green' },
  classroom: { Icon: MessageSquareText, tone: 'blue' },
  alerts: { Icon: Megaphone, tone: 'green' },
  websites: { Icon: PanelsTopLeft, tone: 'orange' },
  insight: { Icon: Sparkles, tone: 'purple' },
} satisfies Record<FeatureIconName, { Icon: typeof Building2; tone: Tone }>;

/**
 * Line icon on a coloured squircle, 37px like the reference feature icons.
 * `dark` swaps to a dark squircle with a light icon (used on coloured cards).
 */
export function FeatureIcon({ name, size = 37, dark = false }: { name: FeatureIconName; size?: number; dark?: boolean }) {
  const { Icon, tone } = featureIcons[name];
  return (
    <span
      className={`tone-${tone} relative inline-grid shrink-0 place-items-center`}
      style={{ width: size, height: size } as CSSProperties}
      aria-hidden="true"
    >
      <svg viewBox="0 0 22 22" className="absolute inset-0 h-full w-full">
        <path d={SQUIRCLE} style={{ fill: dark ? 'var(--tone-dark)' : 'var(--tone)' }} />
      </svg>
      <Icon className="relative" size={Math.round(size * 0.52)} strokeWidth={1.8} color={dark ? 'var(--tone)' : '#000'} />
    </span>
  );
}

export function PlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true" focusable="false">
      <path d="M0 30C0 5 5 0 30 0s30 5 30 30-5 30-30 30S0 55 0 30Z" fill="#fff" />
      <path d="M24 19.5v21l17-10.5-17-10.5Z" fill="#000" />
    </svg>
  );
}

/* Simple, generic social glyphs (drawn for this project, not brand marks). */
type Social = { label: string; href: string; path: string };

export const socials: Social[] = [
  {
    label: 'Facebook',
    href: '#facebook',
    path: 'M13 18.5v-7.7c0-1.8 1-2.8 2.7-2.8h.6M10.3 12.2h5.3',
  },
  {
    label: 'X',
    href: '#x',
    path: 'M7 7l10 10M17 7 7 17',
  },
  {
    label: 'LinkedIn',
    href: '#linkedin',
    path: 'M8 10.5V17M8 7.6v.1M11.5 17v-6.5M11.5 13.3c0-1.7 1-2.9 2.5-2.9s2.5.9 2.5 2.8V17',
  },
  {
    label: 'Instagram',
    href: '#instagram',
    path: 'M8.5 6.5h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2ZM12 9.4a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2ZM15.6 8.4v.1',
  },
  {
    label: 'YouTube',
    href: '#youtube',
    path: 'M6.5 9.2c0-1.2.9-2 2.1-2.1 2.2-.1 4.6-.1 6.8 0 1.2.1 2.1.9 2.1 2.1v5.6c0 1.2-.9 2-2.1 2.1-2.2.1-4.6.1-6.8 0-1.2-.1-2.1-.9-2.1-2.1ZM10.8 10v4l3.4-2Z',
  },
];

export function SocialIcon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" className="max-lg:h-8 max-lg:w-8">
      <circle cx="12" cy="12" r="12" fill="currentColor" />
      <path d={path} fill="none" stroke="var(--color-green-dark)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
