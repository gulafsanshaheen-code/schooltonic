import { pilot } from '../content/launch';

/** How a pilot starts: three steps, one at a time. */
export function PilotStart() {
  return (
    <section id="pilot" className="pilot-start" aria-labelledby="pilot-title">
      <div className="wrap">
        <div className="intro centered">
          <h2 id="pilot-title" className="heading-lg">
            {pilot.title}
          </h2>
          <p>{pilot.text}</p>
        </div>
        <ol className="pilot-start__steps">
          {pilot.steps.map((step, i) => (
            <li key={step.title} className="pilot-start__step">
              <span className="pilot-start__num" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="pilot-start__title">{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
