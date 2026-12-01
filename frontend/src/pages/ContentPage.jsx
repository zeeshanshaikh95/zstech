import usePageSeo from '../lib/usePageSeo.js';
import { SITE } from '../data/pages.js';

const Check = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m20 6-11 11-5-5" />
  </svg>
);

export default function ContentPage({ page, path, crumbs, related = [] }) {
  usePageSeo({
    title: page.metaTitle,
    description: page.metaDescription,
    path,
  });

  return (
    <article>
      <header className="page-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/">Home</a>
            {crumbs.map((crumb) => (
              <span key={crumb.label}>
                <span aria-hidden="true">/</span>
                {crumb.href ? <a href={crumb.href}>{crumb.label}</a> : <span>{crumb.label}</span>}
              </span>
            ))}
          </nav>

          <span className="kicker">{page.kicker}</span>
          <h1 className="page-title">{page.h1}</h1>
          <p className="page-lead">{page.lead}</p>

          <div className="page-actions">
            <a className="btn btn-primary" href="/contact/">
              Get a fixed quote <span className="arr" aria-hidden="true">→</span>
            </a>
            <a className="btn btn-ghost" href="/work/">
              See our work
            </a>
          </div>

          {page.highlights ? (
            <div className="page-highlights">
              {page.highlights.map((item) => (
                <div className="page-highlight" key={item.title}>
                  <h2>{item.title}</h2>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </header>

      <div className="section">
        <div className="wrap page-layout">
          <div className="page-body">
            {page.sections.map((section) => (
              <section key={section.h2}>
                <h2>{section.h2}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}

            {page.includes ? (
              <section>
                <h2>What&apos;s included</h2>
                <ul className="check-list">
                  {page.includes.map((item) => (
                    <li key={item}>
                      <Check />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {page.faqs ? (
              <section>
                <h2>Questions, answered</h2>
                <div className="page-faq">
                  {page.faqs.map((item) => (
                    <details key={item.q}>
                      <summary>{item.q}</summary>
                      <p>{item.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="page-aside">
            <div className="card page-cta">
              <span className="kicker">Start a project</span>
              <h2>Tell us what you need.</h2>
              <p>
                We reply within 24 hours with next steps and a fixed-price
                plan.
              </p>
              <a className="btn btn-primary" href="/contact/">
                Get a quote <span className="arr" aria-hidden="true">→</span>
              </a>
              <a
                className="textlink"
                href={`https://wa.me/${(SITE.phoneRaw || '').replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us <span className="arr" aria-hidden="true">→</span>
              </a>
              <span className="page-cta-meta">
                {SITE.email} · {SITE.cities}
              </span>
            </div>

            {page.facts ? (
              <div className="card page-facts">
                <h2>At a glance</h2>
                <dl>
                  {page.facts.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}

            {related.length ? (
              <nav className="card page-related" aria-label="Related pages">
                <h2>Related pages</h2>
                {related.map((item) => (
                  <a key={item.href} href={item.href}>
                    <span>{item.label}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                ))}
              </nav>
            ) : null}
          </aside>
        </div>
      </div>
    </article>
  );
}
