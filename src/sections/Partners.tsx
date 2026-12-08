import { districtSeals } from '../components/DistrictSeals';
import { Marquee } from '../components/Marquee';
import { trust } from '../content/home';

/** Dark band with an endless strip of illustrative school seals. */
export function Partners() {
  return (
    <section className="partners" aria-labelledby="partners-title">
      <div className="wrap">
        <div className="intro centered">
          <h2 id="partners-title" className="heading-lg">
            {trust.title}
          </h2>
        </div>
      </div>
      <Marquee gap="var(--partners-gap)" speed={100} label="Illustrative schools using School Tonic">
        {districtSeals.map((Seal, i) => (
          // A fixed list, so the position is a stable key.
          <li key={i} className="partners__logo">
            <Seal />
          </li>
        ))}
      </Marquee>
    </section>
  );
}
