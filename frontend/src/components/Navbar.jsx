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

export const PRODUCT_LINKS = [
  { href: 'https://followloop.zstech.space/', label: 'FollowLoop', desc: 'Gmail follow-up reminders' },
  { href: 'https://ziopdf.zstech.space/', label: 'ZioPDF', desc: '27 offline PDF tools' },
  { href: 'https://salon.zstech.space/', label: 'SalonPulse', desc: 'Operating system for salons' },
  { href: 'https://buy.zstech.space/', label: 'BuyLoop', desc: 'Price-drop & warranty tracker' },
  { href: 'https://trizla.zstech.space/', label: 'Trizla', desc: 'Offline CRM for local businesses' },
  { href: 'https://my.zstech.space/', label: 'Client Portal', desc: 'Projects, invoices & messages' },
];

export default function Navbar({ menuOpen, onToggle, onClose }) {
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setProductsOpen(false);
  }, [pathname]);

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
          {NAV_LINKS.slice(0, 3).map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={isActive(href) ? 'active' : ''}
              aria-current={isActive(href) ? 'page' : undefined}
            >
              {label}
            </a>
          ))}

          <div className={`nav-dropdown ${productsOpen ? 'open' : ''}`}>
            <button
              type="button"
              className="nav-dropdown-btn"
              aria-haspopup="true"
              aria-expanded={productsOpen}
              onClick={() => setProductsOpen((value) => !value)}
            >
              Products
              <svg className="nav-chevron" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2.5 4.5 6 8l3.5-3.5" />
              </svg>
            </button>
            <div className="nav-dropdown-panel">
              {PRODUCT_LINKS.map(({ href, label, desc }) => (
                <a key={href} href={href}>
                  <span className="nav-dropdown-name">{label}</span>
                  <span className="nav-dropdown-desc">{desc}</span>
                </a>
              ))}
              <a className="nav-dropdown-all" href="/products/">
                View all products <span className="arr" aria-hidden="true">\u2192</span>
              </a>
            </div>
          </div>

          {NAV_LINKS.slice(3).map(({ href, label }) => (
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
