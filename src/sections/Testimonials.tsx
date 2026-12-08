import { useRef, useState } from 'react';
import { Img } from '../components/Img';
import { SquircleArrowLarge } from '../components/icons';
import { testimonials } from '../content/home';

const pad = (n: number) => String(n).padStart(2, '0');

/** One quote at a time, cross-fading, with a counter and arrow buttons. */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const go = (next: number) => {
    const target = Math.max(0, Math.min(count - 1, next));
    setIndex(target);
    // A button that becomes disabled drops keyboard focus; hand it to the other one.
    if (target === 0) nextRef.current?.focus();
    if (target === count - 1) prevRef.current?.focus();
  };

  return (
    <section className="quotes" aria-roledescription="carousel" aria-label="What school leaders say">
      <div className="wrap">
        <div className="quotes__slides">
          {testimonials.map((item, i) => (
            <figure
              key={item.name}
              className={`quotes__slide${i === index ? ' is-active' : ''}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              inert={i !== index}
            >
              <div className="quotes__columns">
                <div className="quotes__media">
                  <Img
                    photo={item.photo}
                    widths={[260, 520, 780]}
                    ratio={400 / 545}
                    sizes="(max-width: 660px) calc(100vw - 48px), 260px"
                  />
                </div>
                <div className="quotes__text">
                  <blockquote className="quotes__quote">
                    <p>
                      {item.quote.map((run) =>
                        run.highlight ? <mark key={run.text}>{run.text}</mark> : <span key={run.text}>{run.text}</span>,
                      )}
                    </p>
                  </blockquote>
                  <figcaption className="quotes__cite">
                    {item.name}
                    <br />
                    {item.role}
                    <br />
                    {item.org}
                    {item.note && (
                      <>
                        <br />
                        <span className="quotes__note">{item.note}</span>
                      </>
                    )}
                  </figcaption>
                </div>
              </div>
            </figure>
          ))}

          <div className="quotes__nav">
            <span className="quotes__counter" aria-live="polite">
              <span className="sr-only">Testimonial </span>
              {pad(index + 1)} / {pad(count)}
            </span>
            <button
              ref={prevRef}
              type="button"
              className="arrow-btn arrow-btn-white"
              aria-label="Previous testimonial"
              disabled={index === 0}
              onClick={() => go(index - 1)}
            >
              <SquircleArrowLarge direction="prev" />
            </button>
            <button
              ref={nextRef}
              type="button"
              className="arrow-btn arrow-btn-white"
              aria-label="Next testimonial"
              disabled={index === count - 1}
              onClick={() => go(index + 1)}
            >
              <SquircleArrowLarge />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
