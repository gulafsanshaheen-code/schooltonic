import { Smartphone, TabletSmartphone } from 'lucide-react';
import { SocialIcon, socials } from '../components/icons';
import { LogoMark } from '../components/Logo';
import { brand, footer } from '../content/site';

/** Generic app-store style badge (no store trademarks). */
function AppBadge({ href, small, label, icon }: { href: string; small: string; label: string; icon: 'phone' | 'tablet' }) {
  const Icon = icon === 'phone' ? Smartphone : TabletSmartphone;
  return (
    <a className="app-badge" href={href}>
      <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
      <span>
        <small>{small}</small>
        <strong>{label}</strong>
      </span>
    </a>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contact" className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__content">
          <a href="#top" className="site-footer__mark" aria-label={`${brand.name} home`}>
            <LogoMark size={130} />
          </a>
          <nav className="site-footer__columns" aria-label="Footer">
            {footer.columns.map((column) => (
              <div key={column.title} className="site-footer__col">
                <h2 className="eyebrow eyebrow--plain">{column.title}</h2>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="site-footer__details">
          <div className="site-footer__row site-footer__row--top">
            <address className="not-italic">
              {footer.address && (
                <>
                  {footer.address}
                  <span className="site-footer__rule" aria-hidden="true">
                    |
                  </span>
                </>
              )}
              <a href={`mailto:${footer.email}`}>{footer.email}</a>
            </address>
            <div className="site-footer__apps">
              <AppBadge href="#app-ios" small="Get the app for" label="iPhone" icon="phone" />
              <AppBadge href="#app-android" small="Get the app for" label="Android" icon="tablet" />
            </div>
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

      {/* Oversized wordmark, cropped by the bottom of the page. Sized so its
          capitals are about as tall as the reference's (~11% of the width). */}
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
