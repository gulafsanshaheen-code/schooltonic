import { plans, planRows, planTotals, type PlanId } from '../content/plans';
import { cta } from '../content/home';
import { Faq } from './Faq';

const cell = (count: [number, number] | null) =>
  count ? (
    <>
      {count[0]} <span className="plans-table__of">/ {count[1]}</span>
    </>
  ) : (
    <span className="plans-table__none" aria-label="Not included">
      —
    </span>
  );

/** Three plan cards, the module-by-module menu table, and the plan questions. */
export function PlansTable() {
  const totals = (id: PlanId) => planTotals[id];
  return (
    <section id="plans" className="plans" aria-labelledby="plans-title">
      <div className="wrap">
        <div className="intro centered">
          <p className="eyebrow">Plans</p>
          <h2 id="plans-title" className="heading-lg">
            Three plans, one growing system
          </h2>
          <p>Each plan includes everything in the one before it. Moving up never takes a feature away. It only adds.</p>
        </div>

        <ul className="plans__cards">
          {plans.map((plan) => (
            <li key={plan.id} className={`plan-card plan-card--${plan.id}`}>
              <h3 className="plan-card__name">{plan.name}</h3>
              <p className="plan-card__tagline">{plan.tagline}</p>
              <p className="plan-card__count">
                <strong>{totals(plan.id).menus}</strong> of 84 menus · <strong>{totals(plan.id).modules}</strong> of 17 modules
              </p>
              <p className="plan-card__who">
                <span>Who it is for</span> {plan.who}
              </p>
              <p className="plan-card__includes">{plan.includes}</p>
              <a className="btn btn-outline btn-sm" href={cta.button.href}>
                {cta.button.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="plans-table-wrap" role="region" aria-label="Menus by plan, scrollable" tabIndex={0}>
          <table className="plans-table">
            <caption>Menus in each plan, by module</caption>
            <thead>
              <tr>
                <th scope="col">Module</th>
                <th scope="col" className="plans-table__plan plans-table__plan--free">
                  Free
                </th>
                <th scope="col" className="plans-table__plan plans-table__plan--basic">
                  Basic
                </th>
                <th scope="col" className="plans-table__plan plans-table__plan--advanced">
                  Advanced
                </th>
              </tr>
            </thead>
            <tbody>
              {planRows.map((row) => (
                <tr key={row.module}>
                  <th scope="row">{row.module}</th>
                  <td>{cell(row.free)}</td>
                  <td>{cell(row.basic)}</td>
                  <td>{cell(row.advanced)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Menus in plan</th>
                <td>{planTotals.free.menus} of 84</td>
                <td>{planTotals.basic.menus} of 84</td>
                <td>{planTotals.advanced.menus} of 84</td>
              </tr>
              <tr>
                <th scope="row">Modules in plan</th>
                <td>{planTotals.free.modules} of 17</td>
                <td>{planTotals.basic.modules} of 17</td>
                <td>{planTotals.advanced.modules} of 17</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <Faq />
      </div>
    </section>
  );
}
