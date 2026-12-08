import { ArrowLink } from '../components/Button';
import { FeatureIcon, SquircleArrow } from '../components/icons';
import { platform } from '../content/home';

/** Feature list on a light band, closed by the purple "powered by" card. */
export function PlatformFeatures() {
  const { highlight } = platform;
  return (
    <section id="platform" className="features" aria-labelledby="features-title">
      <div className="wrap">
        <div className="intro centered">
          <h2 id="features-title" className="heading-lg">
            {platform.title}
          </h2>
          <p>{platform.text}</p>
        </div>

        <ul className="features__list">
          {platform.items.map((item) => (
            <li key={item.title}>
              <a className="features__item" href={item.href}>
                <div className="features__info">
                  <FeatureIcon name={item.icon} />
                  <div>
                    <h3 className="heading-xs">{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
                <SquircleArrow className="features__arrow" />
              </a>
            </li>
          ))}
        </ul>

        <a className="features__highlight tone-purple hover-parent" href={highlight.link.href}>
          <div className="features__badge">
            <FeatureIcon name="insight" dark />
            <div>
              <div className="features__badge-label">{highlight.label}</div>
              <div className="features__badge-name heading-2xs">{highlight.name}</div>
            </div>
          </div>
          <p>{highlight.text}</p>
          <ArrowLink as="span">{highlight.link.label}</ArrowLink>
        </a>
      </div>
    </section>
  );
}
