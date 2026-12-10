import { faq } from '../content/launch';

/** The plan questions a school asks first, as native disclosure widgets. */
export function Faq() {
  return (
    <section id="faq" className="faq" aria-labelledby="faq-title">
      <div className="wrap">
        <h2 id="faq-title" className="heading-md faq__title">
          {faq.title}
        </h2>
        <div className="faq__list">
          {faq.items.map((item, i) => (
            <details key={item.q} className="faq__item" open={i === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
