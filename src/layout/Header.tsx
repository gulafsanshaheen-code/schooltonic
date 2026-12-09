import { useEffect, useRef, useState } from 'react';
import { Button } from '../components/Button';
import { Logo } from '../components/Logo';
import { launchNav } from '../content/launch';
import { brand, headerActions } from '../content/site';

/** Launch header: logo, three plain links, and the Book A Demo button. */
export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Hide on scroll down, show on scroll up; white background once scrolled.
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 20);
      if (!mobileOpen) setHidden(y > lastY && y > 70);
      lastY = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [mobileOpen]);

  // Escape closes the mobile menu; a click outside closes it too.
  useEffect(() => {
    if (!mobileOpen) return;
    const header = headerRef.current;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (header && !header.contains(event.target as Node)) setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [mobileOpen]);

  const classes = ['site-header', scrolled && 'is-scrolled', hidden && !mobileOpen && 'is-hidden', mobileOpen && 'is-open']
    .filter(Boolean)
    .join(' ');

  return (
    <header ref={headerRef} className={classes}>
      <div className="site-header__bar">
        <a href="#top" className="site-header__logo" aria-label={`${brand.name} home`}>
          <Logo />
        </a>

        <nav className="main-nav" aria-label="Main">
          <ul id="primary-menu">
            {launchNav.map((link) => (
              <li key={link.href}>
                <a className="main-nav__link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <Button href={headerActions.demo.href} size="sm">
            {headerActions.demo.label}
          </Button>
        </div>

        <button
          type="button"
          className="site-header__toggle"
          aria-controls="mobile-menu"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span className="bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      <div id="mobile-menu" className="site-header__menu">
        {launchNav.map((link) => (
          <a key={link.href} className="site-header__menu-link" href={link.href} onClick={() => setMobileOpen(false)}>
            {link.label}
          </a>
        ))}
        <Button href={headerActions.demo.href} onClick={() => setMobileOpen(false)}>
          {headerActions.demo.label}
        </Button>
      </div>
    </header>
  );
}
