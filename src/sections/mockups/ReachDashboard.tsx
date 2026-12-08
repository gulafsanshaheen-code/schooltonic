import { Check } from 'lucide-react';
import { LogoMark } from '../../components/Logo';
import { brand } from '../../content/site';
import { reach } from '../../content/home';
import { u } from './scale';

const legendColor = {
  'green-dark': 'var(--color-green-10)',
  green: 'var(--color-green)',
  grey: '#c9c9c9',
} as const;

/** Product-style "reach" dashboard on a green frame (HTML/CSS, no screenshots). */
export function ReachDashboard() {
  const { dashboard } = reach;
  const ring = 2 * Math.PI * 62;
  return (
    <div className="@container relative aspect-[58/48] w-full text-left" role="img" aria-label="Dashboard showing how many households a district can reach">
      {/* Green frame */}
      <div className="absolute top-[1.9%] right-0 bottom-[1.9%] left-[14.8%] overflow-hidden bg-green" style={{ borderRadius: u(20) }}>
        {/* Dashboard window, bleeding off the frame */}
        <div
          className="absolute bg-white"
          style={{
            left: u(68),
            top: u(45),
            width: u(520),
            height: u(470),
            borderTopLeftRadius: u(14),
            boxShadow: '0 0 0 1px rgb(0 0 0 / 0.04), 0 10px 40px rgb(0 0 0 / 0.12)',
          }}
        >
          <div
            className="flex items-center"
            style={{
              height: u(55),
              paddingLeft: u(16),
              gap: u(7),
              borderTopLeftRadius: u(14),
              background: 'linear-gradient(90deg, #fff 0%, var(--color-green-01) 55%, var(--color-green-02) 100%)',
            }}
          >
            <span className="inline-block shrink-0" style={{ width: u(20), height: u(20) }}>
              <LogoMark className="h-full w-full" />
            </span>
            <span className="font-heading font-semibold tracking-[-0.03em]" style={{ fontSize: u(15) }}>
              {brand.name}
            </span>
          </div>

          <div className="font-heading font-medium tracking-[-0.02em]" style={{ margin: `${u(26)} 0 0 ${u(16)}`, fontSize: u(18) }}>
            {dashboard.title}
          </div>

          <div className="flex" style={{ gap: u(26), margin: `${u(20)} 0 0 ${u(16)}` }}>
            {dashboard.counts.map((count) => (
              <div
                key={count.label}
                className="bg-[#f5f5f4]"
                style={{ width: u(112), padding: `${u(9)} ${u(12)}`, borderRadius: u(6), boxShadow: '0 1px 2px rgb(0 0 0 / 0.06)' }}
              >
                <div className="font-heading font-semibold tracking-[-0.02em]" style={{ fontSize: u(16), lineHeight: 1.2 }}>
                  {count.value}
                </div>
                <div className="text-black/60" style={{ fontSize: u(10), marginTop: u(2) }}>
                  {count.label}
                </div>
              </div>
            ))}
          </div>

          {/* Share of households reachable */}
          {/* Narrower than the gap to the ring (which starts at 116) so the caption never runs under it. */}
          <div className="absolute" style={{ left: u(16), top: u(283), width: u(98) }}>
            <div className="font-heading font-semibold tracking-[-0.03em]" style={{ fontSize: u(23), lineHeight: 1 }}>
              {dashboard.share.value}
            </div>
            <div className="text-black/60" style={{ fontSize: u(9.5), marginTop: u(6), lineHeight: 1.4 }}>
              {dashboard.share.label}
            </div>
          </div>
          <div className="absolute flex items-center" style={{ left: u(102), top: u(304), width: u(34) }}>
            <span className="h-px flex-1 bg-black" />
            <span className="rounded-full bg-black" style={{ width: u(5), height: u(5) }} />
          </div>

          {/* Donut */}
          <svg className="absolute" viewBox="0 0 150 150" style={{ left: u(116), top: u(231), width: u(150) }} aria-hidden="true">
            <defs>
              <linearGradient id="reach-ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="var(--color-green-05)" />
                <stop offset="1" stopColor="var(--color-green-08)" />
              </linearGradient>
            </defs>
            <circle cx="75" cy="75" r="62" fill="none" stroke="var(--color-green-01)" strokeWidth="26" />
            <circle
              cx="75"
              cy="75"
              r="62"
              fill="none"
              stroke="url(#reach-ring)"
              strokeWidth="26"
              strokeDasharray={`${ring * 0.996} ${ring}`}
              transform="rotate(-90 75 75)"
            />
          </svg>

          {/* Legend */}
          <div className="absolute flex flex-col" style={{ left: u(291), top: u(230), gap: u(25) }}>
            {dashboard.legend.map((row) => (
              <div key={row.label} className="flex" style={{ gap: u(9) }}>
                <span className="shrink-0" style={{ width: u(4), height: u(34), background: legendColor[row.tone as keyof typeof legendColor] }} />
                <div>
                  <div className="font-heading font-semibold tracking-[-0.02em]" style={{ fontSize: u(15), lineHeight: 1.15 }}>
                    {row.value}
                  </div>
                  <div className="text-black/60" style={{ fontSize: u(9.5), marginTop: u(3) }}>
                    {row.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating checklist card */}
      <div
        className="absolute flex flex-col bg-white"
        style={{
          left: u(34),
          top: u(251),
          width: u(156),
          padding: `${u(10)} ${u(11)}`,
          gap: u(8),
          borderRadius: u(8),
          border: '1px solid var(--color-green-02)',
          boxShadow: '0 8px 24px rgb(0 0 0 / 0.12)',
        }}
      >
        {dashboard.checks.map((item) => (
          <div key={item} className="flex items-center" style={{ gap: u(7), fontSize: u(10.5) }}>
            <span className="grid shrink-0 place-items-center rounded-full bg-green-07 text-white" style={{ width: u(14), height: u(14) }}>
              <Check strokeWidth={3.5} style={{ width: u(9), height: u(9) }} />
            </span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
