import { freePlan } from '../content/freePlan';

/** The Free plan in detail: highlighted card, its highlights, and its modules and menus. */
export function FreePlan() {
  const { totals } = freePlan;
  return (
    <section id="plans" className="free-plan" aria-labelledby="free-plan-title">
      <div className="wrap">
        <div className="intro centered">
          <p className="eyebrow">{freePlan.eyebrow}</p>
          <h2 id="free-plan-title" className="heading-lg">
            {freePlan.title}
          </h2>
          <p>{freePlan.text}</p>
        </div>

        <article className="free-plan__card">
          <span className="free-plan__badge">Start here</span>

          <div className="free-plan__main">
            <h3 className="free-plan__name">Free</h3>
            <p className="free-plan__tagline">{freePlan.tagline}</p>
            <p className="free-plan__who">
              <span>Who it is for</span> {freePlan.who}
            </p>
            <ul className="free-plan__highlights">
              {freePlan.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="free-plan__quote">“{freePlan.quote}”</p>
          </div>

          <div className="free-plan__side">
            <p className="free-plan__totals">
              <strong>
                {totals.menus} / {totals.menusOf}
              </strong>{' '}
              menus
            </p>
            <p className="free-plan__totals-sub">
              {totals.modules} of {totals.modulesOf} modules
            </p>
            <a className="btn btn-arrow" href={freePlan.cta.href}>
              {freePlan.cta.label}
            </a>
          </div>

          <div className="free-plan__table-wrap">
            <table className="free-plan__table">
              <caption>Free plan: menus in each module</caption>
              <thead>
                <tr>
                  <th scope="col">Module</th>
                  <th scope="col">Menus in Free</th>
                </tr>
              </thead>
              <tbody>
                {freePlan.modules.map((m) => {
                  const pct = Math.round((m.inPlan / m.total) * 100);
                  return (
                    <tr key={m.name}>
                      <th scope="row">{m.name}</th>
                      <td>
                        <span className="free-plan__count">
                          {m.inPlan} <span>/ {m.total}</span>
                        </span>
                        <span className="free-plan__bar" aria-hidden="true">
                          <span style={{ width: `${pct}%` }} />
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">Total</th>
                  <td>
                    {totals.menus} / {totals.menusOf} menus · {totals.modules} / {totals.modulesOf} modules
                  </td>
                </tr>
              </tfoot>
            </table>

            <div className="free-plan__not">
              <p>Not in Free</p>
              <ul>
                {freePlan.notIncluded.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
