import { useEffect, useRef, useState } from 'react';
import { ArrowLink } from '../components/Button';
import { SquircleArrowLarge } from '../components/icons';
import { useCases } from '../content/home';
import { usePrefersReducedMotion } from '../lib/hooks';

const CARD_GAP = 16;

/** Horizontal row of coloured cards that scrolls (and snaps) under arrow buttons. */
export function UseCases() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const update = () => {
      setAtStart(scroller.scrollLeft <= 2);
      setAtEnd(scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 2);
    };
    update();
    scroller.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(scroller);
    return () => {
      scroller.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, []);

  const step = (direction: 1 | -1) => {
    const scroller = scrollerRef.current;
    const card = scroller?.querySelector<HTMLElement>('.cases__item');
    if (!scroller || !card) return;
    scroller.scrollBy({ left: direction * (card.offsetWidth + CARD_GAP), behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section className="cases" aria-labelledby="cases-title">
      <div className="wrap">
        <div className="intro">
          <p className="eyebrow tone-blue">{useCases.eyebrow}</p>
          <h2 id="cases-title" className="heading-lg">
            {useCases.title}
          </h2>
          <p>{useCases.text}</p>
        </div>
      </div>

      <div ref={scrollerRef} className="cases__scroller">
        <ul className="cases__track">
          {useCases.cards.map((card) => (
            <li key={card.title} className="cases__item">
              <a className="cases__card hover-parent" href={card.href}>
                <h3 className="heading-sm">{card.title}</h3>
                <ArrowLink as="span">{card.label}</ArrowLink>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="wrap">
        <div className="cases__nav">
          <button
            type="button"
            className="arrow-btn arrow-btn-white"
            aria-label="Previous cards"
            disabled={atStart}
            onClick={() => step(-1)}
          >
            <SquircleArrowLarge direction="prev" />
          </button>
          <button
            type="button"
            className="arrow-btn arrow-btn-white"
            aria-label="Next cards"
            disabled={atEnd}
            onClick={() => step(1)}
          >
            <SquircleArrowLarge />
          </button>
        </div>
      </div>
    </section>
  );
}
