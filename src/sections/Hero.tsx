import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Button } from '../components/Button';
import { Img } from '../components/Img';
import { hero } from '../content/home';
import { usePrefersReducedMotion } from '../lib/hooks';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Index of the outcome tag the hero media flies into. */
const TARGET_INDEX = 5;

export function Hero() {
  // GSAP wraps the pinned section in a spacer element, so the section gets a
  // React-owned parent of its own; React never has to reconcile the spacer.
  const scope = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !scope.current) return;
      const section = scope.current.querySelector<HTMLElement>('.hero');
      const media = scope.current.querySelector<HTMLElement>('.hero__video');
      const target = scope.current.querySelector<HTMLElement>('.video-target');
      const outcomes = scope.current.querySelector<HTMLElement>('.hero__panel--outcomes');
      if (!section || !media || !target || !outcomes) return;
      const intro = section.querySelectorAll<HTMLElement>('.hero__intro, .hero__float-tags');

      // Measure with panel 2 at its final scale so the media lands exactly on the tag.
      const unscaled = <T,>(read: () => T): T => {
        const scale = gsap.getProperty(outcomes, 'scale');
        gsap.set(outcomes, { scale: 1 });
        const value = read();
        gsap.set(outcomes, { scale });
        return value;
      };
      const offset = (axis: 'x' | 'y') =>
        unscaled(() => {
          const from = media.getBoundingClientRect();
          const to = target.getBoundingClientRect();
          return axis === 'x' ? to.left - from.left : to.top - from.top;
        });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=200%',
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .to(intro, { opacity: 0, filter: 'blur(15px)', scale: 0.85, transformOrigin: 'center center', duration: 1 }, 0)
        .set(intro, { pointerEvents: 'none' }, 1)
        .fromTo(
          outcomes,
          { autoAlpha: 0, filter: 'blur(15px)', scale: 1.15 },
          { autoAlpha: 1, filter: 'blur(0px)', scale: 1, duration: 1, transformOrigin: 'center center' },
          0,
        )
        .to(
          media,
          {
            x: () => offset('x'),
            y: () => offset('y'),
            width: () => target.offsetWidth,
            height: () => target.offsetHeight,
            borderRadius: 15,
            duration: 1,
            ease: 'power2.inOut',
          },
          0,
        )
        .from(section.querySelectorAll('.hero-stats__item'), { y: 30, opacity: 0, stagger: 0.1, duration: 0.5 }, 0.6);

      // Images above can shift layout as they load; re-measure once settled.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener('load', refresh);
      return () => window.removeEventListener('load', refresh);
    },
    { scope, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <div ref={scope} id="top">
      <section className={`hero${reducedMotion ? ' is-static' : ''}`} aria-labelledby="hero-title">
        <div className="hero__panel hero__panel--intro">
          <div className="hero__content">
            <div className="hero__intro">
              <h1 id="hero-title" className="heading-lg">
                {hero.title}
              </h1>
              <p>{hero.text}</p>
              <div className="actions">
                <Button href={hero.primary.href} arrow>
                  {hero.primary.label}
                </Button>
                <Button href={hero.secondary.href} variant="outline">
                  {hero.secondary.label}
                </Button>
              </div>
            </div>

            <div className="hero__float-tags hero__media-box" aria-hidden="true">
              {hero.floatingTags.map((tag) => (
                <span key={tag.label} className={`chip tone-${tag.tone}`}>
                  {tag.label}
                </span>
              ))}
            </div>

            <div className="hero__video-box hero__media-box">
              <div className="hero__video">
                {hero.videoSrc ? (
                  <video src={hero.videoSrc} autoPlay muted loop playsInline aria-label={hero.media.alt} />
                ) : (
                  <Img
                    photo={hero.media}
                    widths={[480, 760, 1100, 1500]}
                    sizes="(max-width: 960px) 70vw, 740px"
                    priority
                  />
                )}
              </div>
              <div className="hero__ghost" />
            </div>
          </div>
        </div>

        <div className="hero__panel hero__panel--outcomes">
          <div className="hero__content">
            <h2 className="heading-md">{hero.outcomeTitle}</h2>
          </div>

          <ul className="media-tags">
            {hero.outcomes.map((item, index) => (
              <li key={item.label} className={`media-tag tone-${item.tone}`}>
                <div className={`media-tag__media${index === TARGET_INDEX ? ' video-target' : ''}`}>
                  <Img photo={item.photo} widths={[80, 160, 240]} ratio={1} sizes="80px" decorative />
                </div>
                <span className="chip">{item.label}</span>
              </li>
            ))}
          </ul>

          <ul className="hero-stats">
            {hero.stats.map((stat) => (
              <li key={stat.label} className="hero-stats__item">
                <span className="hero-stats__num heading-xl">{stat.value}</span>
                {stat.label}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
