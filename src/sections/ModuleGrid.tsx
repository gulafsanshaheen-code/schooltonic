import { useState } from 'react';
import { ModuleIcon } from '../components/ModuleIcons';
import { ArrowLink } from '../components/Button';
import { modules } from '../content/modules';

/** Tile grid of the 17 modules, with a switch that reveals what each one replaces by hand. */
export function ModuleGrid() {
  const [without, setWithout] = useState(false);

  return (
    <section id="modules" className={`modules${without ? ' is-without' : ''}`} aria-labelledby="modules-title">
      <div className="wrap">
        <div className="intro centered">
          <p className="eyebrow">Modules</p>
          <h2 id="modules-title" className="heading-lg">
            {modules.title}
          </h2>
          <p>{modules.text}</p>
        </div>

        <div className="modules__toolbar">
          <button
            type="button"
            role="switch"
            aria-checked={without}
            aria-labelledby="modules-switch-label"
            className="modules__switch"
            onClick={() => setWithout((on) => !on)}
          >
            <span className="modules__switch-knob" />
          </button>
          <span id="modules-switch-label" className="modules__switch-label">
            {modules.toggleLabel}
          </span>
        </div>

        <ul className="modules__grid">
          {modules.items.map((item) => (
            <li key={item.label} className="modules__item">
              <a href={item.href} className="modules__link">
                <span className="modules__tile">
                  <ModuleIcon name={item.icon} />
                </span>
                <span className="modules__label">{item.label}</span>
                <span className="modules__note">
                  <svg className="modules__arrow" viewBox="0 0 40 30" aria-hidden="true" focusable="false">
                    <path d="M5 26C12 16 18 12 33 5" />
                    <path d="M24 4l9 1-3 8" />
                  </svg>
                  {item.note}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="modules__foot">
          <ArrowLink href={modules.viewAll.href}>{modules.viewAll.label}</ArrowLink>
        </div>
      </div>
    </section>
  );
}
