import { beforeAfter } from '../content/launch';

/** Three before/after cards: what the school office does today, and what changes. */
export function BeforeAfter() {
  return (
    <section id="problems" className="before-after" aria-labelledby="before-after-title">
      <div className="wrap">
        <div className="intro centered">
          <h2 id="before-after-title" className="heading-lg">
            {beforeAfter.title}
          </h2>
        </div>
        <ul className="before-after__grid">
          {beforeAfter.items.map((item) => (
            <li key={item.before} className="before-after__card">
              <p className="before-after__label">Before</p>
              <p className="before-after__before">{item.before}</p>
              <p className="before-after__label before-after__label--after">With School Tonic</p>
              <p className="before-after__after">{item.after}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
