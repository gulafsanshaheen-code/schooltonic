import { Button } from '../components/Button';
import { SocialIcon, socials } from '../components/icons';
import { LogoMark } from '../components/Logo';
import { contact } from '../content/launch';
import { brand, footer } from '../content/site';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contact" className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__content">
          <a href="#top" className="site-footer__mark" aria-label={`${brand.name} home`}>
            <LogoMark size={130} />
          </a>
        </div>

        <div className="site-footer__details">
          <div className="site-footer__row site-footer__row--top">
            <address className="site-footer__contact not-italic">
              <a href={`tel:${contact.phone}`}>{contact.phone}</a>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </address>
            <Button href="#demo" arrow className="site-footer__cta">
              Book A Demo
            </Button>
          </div>

          <div className="site-footer__row site-footer__row--bottom">
            <ul className="site-footer__legal">
              {footer.legal.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
            <p className="site-footer__copyright">
              © {year} {brand.company} All rights reserved.
            </p>
            <ul className="site-footer__social">
              {socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} aria-label={social.label}>
                    <SocialIcon path={social.path} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Oversized wordmark, cropped by the bottom of the page. */}
      <svg className="site-footer__wordmark" viewBox="0 0 1000 142" aria-hidden="true" focusable="false">
        <text
          x="500"
          y="128"
          textAnchor="middle"
          fill="currentColor"
          fontSize="160"
          fontWeight="600"
          style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.04em' }}
        >
          {brand.name}
        </text>
      </svg>
    </footer>
  );
}
