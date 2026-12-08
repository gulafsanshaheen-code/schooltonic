import { Img } from '../components/Img';
import { SquircleArrow } from '../components/icons';
import { cta } from '../content/home';

/** Orange call-to-action card; the whole card is the link. */
export function Cta() {
  return (
    <section id="demo" className="cta" aria-labelledby="cta-title">
      <div className="wrap">
        <a className="cta__card tone-orange hover-parent" href={cta.button.href}>
          <div className="cta__media">
            <Img photo={cta.photo} widths={[380, 760, 1140]} ratio={38 / 28} sizes="(max-width: 860px) calc(100vw - 78px), 380px" />
          </div>
          <div className="cta__text">
            <div className="intro">
              <h2 id="cta-title" className="cta__title heading-md">
                {cta.title}
              </h2>
              <p>{cta.text}</p>
              <div className="actions">
                <span className="btn btn-white btn-arrow">
                  {cta.button.label}
                  <SquircleArrow className="btn-icon" />
                </span>
              </div>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}
