import { useId } from 'react';
import { Img } from '../../components/Img';
import { LogoMark } from '../../components/Logo';
import { outcomes } from '../../content/home';
import type { Photo } from '../../content/photos';
import { brand } from '../../content/site';
import { u } from './scale';

/* The chart is drawn in its box's own 388 × 253 coordinate space. */
const MONTH_X = [35, 109, 185, 260, 345];
const GRID = [
  { y: 31, label: '1000' },
  { y: 70, label: '800' },
  { y: 109, label: '600' },
  { y: 148, label: '400' },
];
/** Points the curve passes through; those on a month line get a dot. */
const CURVE: [number, number][] = [
  [35, 92],
  [109, 34],
  [163, 64],
  [187, 58],
  [236, 41],
  [260, 49],
  [312, 66],
  [345, 53],
];
const DOTS = CURVE.filter(([x]) => MONTH_X.includes(x));

/** Smooth line through the points (Catmull-Rom turned into cubic Béziers). */
function smoothPath(points: [number, number][]) {
  const at = (i: number) => points[Math.max(0, Math.min(points.length - 1, i))];
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [x0, y0] = at(i - 1);
    const [x1, y1] = at(i);
    const [x2, y2] = at(i + 1);
    const [x3, y3] = at(i + 2);
    const c1x = x1 + (x2 - x0) / 6;
    const c1y = y1 + (y2 - y0) / 6;
    const c2x = x2 - (x3 - x1) / 6;
    const c2y = y2 - (y3 - y1) / 6;
    d += `C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${x2} ${y2}`;
  }
  return d;
}
const LINE = smoothPath(CURVE);

function Avatar({ photo, size, left, top }: { photo: Photo; size: number; left: number; top: number }) {
  return (
    <div
      className="absolute overflow-hidden rounded-full bg-white"
      style={{
        left: u(left),
        top: u(top),
        width: u(size),
        height: u(size),
        border: `${u(4)} solid #fff`,
        boxShadow: '0 10px 28px rgb(0 0 0 / 0.16)',
      }}
    >
      <Img photo={photo} widths={[120, 240]} ratio={1} sizes="104px" decorative className="block h-full w-full object-cover" />
    </div>
  );
}

/** Small role label above an avatar. */
function RoleChip({ label, tone, left, top }: { label: string; tone: string; left: number; top: number }) {
  return (
    <span
      className="absolute whitespace-nowrap"
      style={{
        left: u(left),
        top: u(top),
        padding: `${u(2.5)} ${u(8)}`,
        borderRadius: u(5),
        background: `var(--color-${tone}-02)`,
        color: `var(--color-${tone}-10)`,
        fontSize: u(12),
        lineHeight: 1.25,
        fontWeight: 500,
      }}
    >
      {label}
    </span>
  );
}

/** Analytics card with an engagement line chart on a pink frame (HTML/SVG, no screenshots). */
export function EngagementChart() {
  const { analytics } = outcomes;
  const [families, administrators, teachers] = analytics.roles;
  const gradient = useId();

  return (
    <div
      className="@container relative aspect-[58/48] w-full text-left"
      role="img"
      aria-label="Analytics card with a line chart of family engagement from August to December"
    >
      {/* Pink frame */}
      <div className="absolute top-[4.4%] right-0 bottom-[1%] left-[12.2%] overflow-hidden bg-pink" style={{ borderRadius: u(20) }}>
        {/* Analytics card, cut off by the frame's bottom edge */}
        <div
          className="absolute overflow-hidden bg-white"
          style={{
            left: u(34),
            top: u(54),
            width: u(440),
            height: u(420),
            borderRadius: `${u(14)} ${u(14)} 0 0`,
            boxShadow: '0 0 0 1px rgb(0 0 0 / 0.04), 0 10px 40px rgb(0 0 0 / 0.12)',
          }}
        >
          <div
            className="flex items-center"
            style={{
              height: u(44),
              paddingLeft: u(16),
              gap: u(7),
              background: 'linear-gradient(90deg, var(--color-pink-01) 0%, #fff 45%, var(--color-pink-01) 100%)',
            }}
          >
            <span className="inline-block shrink-0" style={{ width: u(18), height: u(18) }}>
              <LogoMark className="h-full w-full" />
            </span>
            <span className="font-heading font-semibold tracking-[-0.03em]" style={{ fontSize: u(14) }}>
              {brand.name}
            </span>
          </div>

          <div className="font-heading font-medium tracking-[-0.02em]" style={{ margin: `${u(14)} 0 0 ${u(25)}`, fontSize: u(18) }}>
            {analytics.title}
          </div>

          {/* Tabs */}
          <div
            className="relative flex"
            style={{ margin: `${u(26)} 0 0 ${u(25)}`, width: u(388), gap: u(32), borderBottom: '1px solid #e6e6e6' }}
          >
            {analytics.tabs.map((tab, index) => (
              <span
                key={tab}
                className={index === 0 ? 'font-semibold text-black' : 'text-black/55'}
                style={{
                  paddingBottom: u(6),
                  fontSize: u(10),
                  lineHeight: 1.2,
                  boxShadow: index === 0 ? `inset 0 ${u(-2)} 0 #000` : undefined,
                }}
              >
                {tab}
              </span>
            ))}
          </div>

          {/* Chart */}
          <div
            className="absolute"
            style={{
              left: u(25),
              top: u(147),
              width: u(388),
              height: u(253),
              borderRadius: `${u(8)} ${u(8)} 0 0`,
              background: 'linear-gradient(165deg, #efefef 0%, #f6f6f6 55%, #fff 100%)',
            }}
          >
            <svg viewBox="0 0 388 253" className="block h-full w-full" aria-hidden="true">
              <defs>
                <linearGradient id={gradient} gradientUnits="userSpaceOnUse" x1="35" y1="0" x2="345" y2="0">
                  <stop offset="0" stopColor="var(--color-green-07)" />
                  <stop offset="1" stopColor="var(--color-green-04)" />
                </linearGradient>
              </defs>
              <g stroke="#dedede" strokeWidth="0.8">
                {GRID.map((row) => (
                  <line key={row.y} x1="36" x2="372" y1={row.y} y2={row.y} />
                ))}
                {MONTH_X.map((x) => (
                  <line key={x} x1={x} x2={x} y1="20" y2="176" />
                ))}
              </g>
              <g fill="#707070" fontSize="7" style={{ fontFamily: 'var(--font-body)' }}>
                {GRID.map((row) => (
                  <text key={row.y} x="13" y={row.y} dominantBaseline="middle">
                    {row.label}
                  </text>
                ))}
                {analytics.months.map((month, index) => (
                  <text key={month} x={MONTH_X[index]} y="194" textAnchor="middle">
                    {month}
                  </text>
                ))}
              </g>
              <path d={LINE} fill="none" stroke={`url(#${gradient})`} strokeWidth="2.6" strokeLinecap="round" />
              {DOTS.map(([x, y]) => (
                <circle key={x} cx={x} cy={y} r="3.2" fill={`url(#${gradient})`} />
              ))}
            </svg>
          </div>
        </div>
      </div>

      {/* People around the card */}
      <Avatar photo={families.photo} size={62} left={401} top={38} />
      <RoleChip label={families.label} tone={families.tone} left={495} top={80} />
      <Avatar photo={teachers.photo} size={100} left={469} top={99} />
      <RoleChip label={administrators.label} tone={administrators.tone} left={21} top={323} />
      <Avatar photo={administrators.photo} size={103} left={20} top={355} />
    </div>
  );
}
