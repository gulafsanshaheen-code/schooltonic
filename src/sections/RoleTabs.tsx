import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowLink } from '../components/Button';
import { Img } from '../components/Img';
import { roles } from '../content/home';
import { usePrefersReducedMotion } from '../lib/hooks';

/** Panel class by distance from the active tab: the next two photos fan out behind it. */
const stackClass = ['is-active', 'is-next', 'is-after-next'];

/** Audience tabs with a fanned stack of photos (WAI-ARIA tabs pattern). */
export function RoleTabs() {
  const [active, setActive] = useState(0);
  const count = roles.tabs.length;
  const baseId = useId();
  const navRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const firstRender = useRef(true);
  const reducedMotion = usePrefersReducedMotion();

  const select = (index: number, focus = false) => {
    const next = (index + count) % count;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus({ preventScroll: true });
  };

  // When the tabs are a scrolling row (narrow screens), bring the active one into view
  // without scrolling the page itself.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const nav = navRef.current;
    const tab = tabRefs.current[active];
    if (!nav || !tab || nav.scrollWidth <= nav.clientWidth) return;
    const gutter = parseFloat(getComputedStyle(nav).paddingLeft) || 0;
    nav.scrollTo({ left: tab.offsetLeft - gutter, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [active, reducedMotion]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: count - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    select(keys[event.key], true);
  };

  return (
    <section className="roles" aria-labelledby="roles-title">
      <div className="wrap">
        <div className="intro centered">
          <p className="eyebrow tone-pink">{roles.eyebrow}</p>
          <h2 id="roles-title" className="heading-lg">
            {roles.title}
          </h2>
          <p>{roles.text}</p>
        </div>

        <div className="roles__wrapper">
          <div ref={navRef} className="roles__nav" role="tablist" aria-label="Who it is for" onKeyDown={onKeyDown}>
            {roles.tabs.map((tab, i) => (
              <button
                key={tab.label}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${i}`}
                aria-selected={i === active}
                aria-controls={`${baseId}-panel-${i}`}
                tabIndex={i === active ? 0 : -1}
                className={`roles__tab heading-sm${i === active ? ' is-active' : ''}`}
                onClick={() => select(i)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="roles__panels">
            {roles.tabs.map((tab, i) => {
              const offset = (i - active + count) % count;
              return (
                <div
                  key={tab.label}
                  id={`${baseId}-panel-${i}`}
                  role="tabpanel"
                  aria-labelledby={`${baseId}-tab-${i}`}
                  className={`roles__panel ${stackClass[offset] ?? ''}`}
                  inert={offset !== 0}
                >
                  <div className="roles__media">
                    <Img
                      photo={tab.photo}
                      widths={[345, 690, 1035]}
                      ratio={345 / 450}
                      sizes="(max-width: 760px) calc(100vw - 48px), (max-width: 1060px) 45vw, 345px"
                    />
                  </div>
                  <div className="roles__text">
                    <h3 className="heading-2xs">{tab.title}</h3>
                    <p>{tab.text}</p>
                    <ArrowLink href={tab.link.href}>{tab.link.label}</ArrowLink>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
