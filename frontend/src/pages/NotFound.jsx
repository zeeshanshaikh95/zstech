import { useEffect } from 'react';
import usePageSeo from '../lib/usePageSeo.js';

export default function NotFound() {
  usePageSeo({
    title: 'Page not found | ZS Tech',
    description: 'The page you are looking for could not be found. Explore ZS Tech services or get in touch.',
    path: window.location.pathname,
  });

  useEffect(() => {
    const robots = document.head.querySelector('meta[name="robots"]');
    if (robots) robots.setAttribute('content', 'noindex,follow');
  }, []);

  return (
    <header className="page-hero">
      <div className="wrap">
        <span className="kicker">404</span>
        <h1 className="page-title">This page took a different route.</h1>
        <p className="page-lead">
          The page you were looking for is not here. Head back home or tell us
          what you need and we will point you in the right direction.
        </p>
        <div className="page-actions">
          <a className="btn btn-primary" href="/">
            Back to home <span className="arr" aria-hidden="true">→</span>
          </a>
          <a className="btn btn-ghost" href="/contact/">
            Contact ZS Tech
          </a>
        </div>
      </div>
    </header>
  );
}
