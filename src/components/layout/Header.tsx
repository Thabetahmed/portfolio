import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { navigation, person } from '../../data/portfolio';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
        requestAnimationFrame(() => menuButtonRef.current?.focus({ preventScroll: true }));
      }
    };
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const closeAtDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    desktopQuery.addEventListener('change', closeAtDesktop);
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      desktopQuery.removeEventListener('change', closeAtDesktop);
    };
  }, [isOpen]);

  const closeMobileNavigation = () => {
    setIsOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus({ preventScroll: true }));
  };

  return (
    <header className="site-header">
      <div className="site-container flex h-[84px] items-center justify-between gap-8">
        <a href="#top" className="brand-mark" aria-label={`${person.name}, back to top`}>
          <span className="brand-monogram" aria-hidden="true">
            MAT<span>.</span>
          </span>
          <span className="brand-copy">
            <strong>{person.shortName}</strong>
            <small>AI & Data Science</small>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a key={item.href} className="nav-link" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-cta hidden lg:inline-flex" href="#contact">
          Let&apos;s connect
          <span aria-hidden="true">↗</span>
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          className="menu-toggle lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-menu lg:hidden ${isOpen ? 'mobile-menu--open' : ''}`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <nav className="site-container" aria-label="Mobile navigation">
          {navigation.map((item, index) => (
            <a key={item.href} href={item.href} onClick={closeMobileNavigation}>
              <span aria-hidden="true">0{index + 1}</span>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
