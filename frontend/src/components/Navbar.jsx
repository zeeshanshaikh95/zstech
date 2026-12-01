import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import BrandMark from './BrandMark.jsx';

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/systems/', label: 'Systems' },
  { href: '/work/', label: 'Work' },
  { href: '/social/', label: 'Social' },
  { href: '/process/', label: 'Process' },
  { href: '/contact/', label: 'Contact' },
  { href: '/about/', label: 'About' },
];

export default function Navbar({ menuOpen, onToggle, onClose }) {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 12);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href);

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="wrap nav-inner">
        <a className="brand" href="/" onClick={onClose}>
          <BrandMark />
          <span className="brand-name">ZS <span>Tech</span></span>
        </a>

        <nav className="nav-links" aria-label="Main">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={isActive(href) ? 'active' : ''}
              aria-current={isActive(href) ? 'page' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <a href="/contact/" className="btn btn-primary">
            Start a project
          </a>
          <button
            type="button"
            className={`burger ${menuOpen ? 'open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
            onClick={onToggle}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
