import { LogoMark } from '../components/Logo';
import { contact } from '../content/launch';
import { brand } from '../content/site';

/** Minimal footer: logo on the left, phone and email on the right. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contact" className="site-footer site-footer--min">
      <div className="wrap footer-min">
        <a href="#top" className="footer-min__logo" aria-label={`${brand.name} home`}>
          <LogoMark size={96} />
        </a>
        <address className="footer-min__contact">
          <a href={`tel:${contact.phone}`}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </address>
      </div>
      <p className="footer-min__copy">
        © {year} {brand.company} All rights reserved.
      </p>
    </footer>
  );
}
