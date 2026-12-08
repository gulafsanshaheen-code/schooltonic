import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import { Button } from '../components/Button';
import { Chevron } from '../components/icons';
import { Logo } from '../components/Logo';
import { brand, headerActions, navPanels } from '../content/site';
import { useIsDesktopNav } from '../lib/hooks';
import { NavPanelContent } from './NavPanel';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const isDesktop = useIsDesktopNav();
  const [activePanel, setActivePanel] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  const menuOpen = isDesktop ? activePanel !== null : mobileOpen;

  const closeAll = useCallback(() => {
    setActivePanel(null);
    setMobileOpen(false);
  }, []);

  // Hide on scroll down, show on scroll up; white background once scrolled.
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 20);
      if (!menuOpen) setHidden(y > lastY && y > 70);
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
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) setHidden(false);
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  // Switching between the desktop and mobile layouts resets the menus.
  useEffect(() => {
    closeAll();
  }, [isDesktop, closeAll]);

  // Escape closes, Tab stays inside the open menu, clicks outside close it.
  useEffect(() => {
    if (!menuOpen) return;
    const header = headerRef.current;
    const onKey = (event: KeyboardEvent) => {
      if (!header) return;
      if (event.key === 'Escape') {
        const trigger = activePanel ? header.querySelector<HTMLElement>(`[data-panel="${activePanel}"]`) : null;
        if (!isDesktop && activePanel) {
          setActivePanel(null);
        } else {
          closeAll();
        }
        (trigger ?? header.querySelector<HTMLElement>('.site-header__toggle'))?.focus();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = [...header.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (header && !header.contains(event.target as Node)) closeAll();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [menuOpen, activePanel, isDesktop, closeAll]);

  // On mobile, move focus into a sub-panel when it slides in.
  useEffect(() => {
    if (isDesktop || !activePanel) return;
    const back = headerRef.current?.querySelector<HTMLElement>(`#panel-${activePanel} .nav-panel__back`);
    const id = window.setTimeout(() => back?.focus(), 320);
    return () => window.clearTimeout(id);
  }, [activePanel, isDesktop]);

  const onTriggerClick = (id: string) => setActivePanel((current) => (current === id ? null : id));

  const onBack = () => {
    const id = activePanel;
    setActivePanel(null);
    if (id) headerRef.current?.querySelector<HTMLElement>(`[data-panel="${id}"]`)?.focus();
  };

  // Close after following a link inside the menu.
  const onPanelClick = (event: ReactMouseEvent) => {
    if ((event.target as HTMLElement).closest('a')) closeAll();
  };

  const onTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, id: string) => {
    if (event.key === 'ArrowDown' && isDesktop) {
      event.preventDefault();
      setActivePanel(id);
      window.requestAnimationFrame(() =>
        headerRef.current?.querySelector<HTMLElement>(`#panel-${id} a`)?.focus(),
      );
    }
  };

  const classes = [
    'site-header',
    scrolled && 'is-scrolled',
    hidden && !menuOpen && 'is-hidden',
    menuOpen && 'is-open',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header
      ref={headerRef}
      className={classes}
      onMouseLeave={() => isDesktop && setActivePanel(null)}
    >
      <div className="site-header__bar">
        <a href="#top" className="site-header__logo" aria-label={`${brand.name} home`}>
          <Logo />
        </a>

        <button
          type="button"
          className="site-header__toggle"
          aria-controls="primary-menu"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => {
            setMobileOpen((open) => !open);
            setActivePanel(null);
          }}
        >
          <span className="bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <nav className="main-nav" aria-label="Main">
          <ul id="primary-menu">
            {navPanels.map((panel) => (
              <li key={panel.id}>
                <button
                  type="button"
                  className="main-nav__trigger"
                  data-panel={panel.id}
                  aria-expanded={activePanel === panel.id}
                  aria-controls={`panel-${panel.id}`}
                  onMouseEnter={() => isDesktop && setActivePanel(panel.id)}
                  onClick={() => onTriggerClick(panel.id)}
                  onKeyDown={(event) => onTriggerKeyDown(event, panel.id)}
                >
                  {panel.label}
                  <Chevron />
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <Button href={headerActions.demo.href} size="sm">
            {headerActions.demo.label}
          </Button>
          <Button href={headerActions.signIn.href} size="sm" variant="outline">
            {headerActions.signIn.label}
          </Button>
        </div>
      </div>

      <div className={`nav-panels${activePanel ? ' is-open' : ''}`} onClick={onPanelClick}>
        {navPanels.map((panel) => (
          <div
            key={panel.id}
            id={`panel-${panel.id}`}
            className={`nav-panel${activePanel === panel.id ? ' is-active' : ''}`}
            role="region"
            aria-label={panel.label}
          >
            <button type="button" className="nav-panel__back" onClick={onBack}>
              <Chevron />
              Back
            </button>
            <NavPanelContent panel={panel} />
          </div>
        ))}
      </div>
    </header>
  );
}
