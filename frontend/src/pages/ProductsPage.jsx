import { sectionSeo } from '../data/pages.js';
import usePageSeo from '../lib/usePageSeo.js';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import AutomationFlow from '../components/AutomationFlow.jsx';

const ICONS = {
  mail: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="m3 7 9 6.5L21 7" />
    </svg>
  ),
  file: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <path d="M14 3v6h6" />
    </svg>
  ),
  calendar: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="16" rx="2.4" />
      <path d="M8 2.5v4M16 2.5v4M3 9.5h18" />
      <path d="M8 13h2M14 13h2M8 17h2M14 17h2" />
    </svg>
  ),
  tag: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8Z" />
      <circle cx="7" cy="7" r="1.4" />
    </svg>
  ),
  users: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
      <path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M17.5 14.6a5.5 5.5 0 0 1 3 5.4" />
    </svg>
  ),
  box: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 8.2 12 3 3 8.2v7.6L12 21l9-5.2z" />
      <path d="m3 8.2 9 5.1 9-5.1M12 13.3V21" />
    </svg>
  ),
};

const PRODUCTS = [
  {
    name: 'FollowLoop',
    href: 'https://followloop.zstech.space/',
    icon: 'mail',
    desc: 'A free Chrome extension that reminds you to follow up in Gmail — ready messages, repeating nudges and a waiting-for-reply list. No account, no auto-send.',
    features: ['Gmail reminders', 'Ready messages', 'Private by design'],
  },
  {
    name: 'ZioPDF',
    href: 'https://ziopdf.zstech.space/',
    icon: 'file',
    desc: '27 PDF tools in a Chrome extension that run 100% offline — merge, split, compress, convert, edit and sign without uploading your files anywhere.',
    features: ['100% offline', '27 tools', 'Try online free'],
  },
  {
    name: 'SalonPulse',
    href: 'https://salon.zstech.space/',
    icon: 'calendar',
    desc: 'The operating system for modern salons: booking, front desk, POS, CRM, marketing, inventory and payroll in one calm workspace.',
    features: ['Booking & POS', 'CRM', 'Inventory & payroll'],
  },
  {
    name: 'BuyLoop',
    href: 'https://buy.zstech.space/',
    icon: 'tag',
    desc: 'A free purchase tracker for price drops, return deadlines, warranties and gift cards — claim the difference before the window closes.',
    features: ['Price-drop alerts', 'Return tracking', 'Gift cards'],
  },
  {
    name: 'Trizla',
    href: 'https://trizla.zstech.space/',
    icon: 'users',
    desc: 'A free offline CRM Android app for salons, clinics, gyms, shops and freelancers: customers, bookings, invoices, payments and expenses. No account, no cloud.',
    features: ['Works offline', 'Customers & bookings', 'Invoices & payments'],
  },
  {
    name: 'Client Portal',
    href: 'https://my.zstech.space/',
    icon: 'box',
    desc: 'The ZS Tech client portal: track projects, view invoices, approve content calendars and message your team in one secure place.',
    features: ['Projects', 'Invoices', 'Messages'],
  },
];

export default function ProductsPage() {
  usePageSeo(sectionSeo('products'));

  return (
    <>
      <PageHero
        kicker="Our products"
        title={<>Software we built,<br /><span className="serif">ready to use.</span></>}
        lead="Tools we designed, built and maintain ourselves — open any one and start using it today. Some are free Chrome extensions, some run your whole shop."
        actions={
          <>
            <a className="btn btn-primary" href="/contact/">Start a project</a>
            <a className="btn btn-ghost" href="/services/">All services</a>
          </>
        }
      />

      <section className="section">
        <div className="wrap">
          <div className="sys-grid">
            {PRODUCTS.map((item, i) => (
              <Reveal key={item.name} delay={i * 60}>
                <article className="card sys product-card">
                  <span className="sys-ico">{ICONS[item.icon]}</span>
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                  <div className="product-features" aria-label={`${item.name} highlights`}>
                    {item.features.map((feature) => (
                      <span key={feature}>{feature}</span>
                    ))}
                  </div>
                  <a className="textlink product-visit" href={item.href}>
                    Visit {item.name} <span className="arr" aria-hidden="true">→</span>
                  </a>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="flow-panel" delay={120}>
            <div className="flow-copy">
              <span className="kicker">Your product next</span>
              <h3>Need software like these,<br /><span className="serif">built for your business?</span></h3>
              <p>
                Every product above started as a problem we solved for a real
                business. Tell us yours — we will map it, price it fixed,
                and build it.
              </p>
              <a href="/contact/" className="btn btn-primary">
                Talk to us <span className="arr" aria-hidden="true">→</span>
              </a>
            </div>
            <AutomationFlow />
          </Reveal>
        </div>
      </section>
    </>
  );
}
