import { ArrowLink } from '../components/Button';
import { Img } from '../components/Img';
import { resources } from '../content/home';

/** Three resource cards with a type tag; the link label shows on hover. */
export function Resources() {
  return (
    <section className="resources" aria-labelledby="resources-title">
      <div className="wrap">
        <div className="intro centered">
          <h2 id="resources-title" className="heading-lg">
            {resources.title}
          </h2>
        </div>
        <ul className="resources__list">
          {resources.items.map((item) => (
            <li key={item.title}>
              <a className="resources__item hover-parent" href={item.href}>
                <div>
                  <div className="resources__media">
                    <span className={`label-tag tone-${item.tone}`}>{item.type}</span>
                    <Img
                      photo={item.photo}
                      widths={[360, 720, 1080]}
                      ratio={1}
                      sizes="(max-width: 660px) calc(100vw - 48px), (max-width: 1270px) 31vw, 370px"
                    />
                  </div>
                  <h3 className="resources__title">{item.title}</h3>
                </div>
                <ArrowLink as="span">{resources.linkLabel}</ArrowLink>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
