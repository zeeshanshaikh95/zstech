import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import siteData from '../../../backend/data/siteData.js';
import { homeMeta } from '../data/pages.js';
import usePageSeo from '../lib/usePageSeo.js';
import useSiteData from '../lib/useSiteData.js';
import ProjectModal from '../components/ProjectModal.jsx';
import '../scroll.css';

gsap.registerPlugin(ScrollTrigger);

const ICONS = {
  code: (
    <>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </>
  ),
  app: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="2.6" />
      <path d="M10 5h4" />
      <path d="M11 18.5h2" />
    </>
  ),
  extension: (
    <>
      <path d="M8.5 3.5a2.5 2.5 0 0 1 5 0V5H17a1 1 0 0 1 1 1v3.5h1.5a2.5 2.5 0 0 1 0 5H18V18a1 1 0 0 1-1 1h-3.5v1.5a2.5 2.5 0 0 1-5 0V19H5a1 1 0 0 1-1-1v-3.5H5.5a2.5 2.5 0 0 0 0-5H4V6a1 1 0 0 1 1-1h3.5z" />
    </>
  ),
  systems: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.6" />
      <rect x="14" y="3" width="7" height="7" rx="1.6" />
      <rect x="3" y="14" width="7" height="7" rx="1.6" />
      <rect x="14" y="14" width="7" height="7" rx="1.6" />
    </>
  ),
  social: (
    <>
      <circle cx="18" cy="5" r="2.6" />
      <circle cx="6" cy="12" r="2.6" />
      <circle cx="18" cy="19" r="2.6" />
      <path d="m8.4 10.8 7.2-4.2M8.4 13.2l7.2 4.2" />
    </>
  ),
  growth: (
    <>
      <polyline points="3 17 9 11 13 15 21 7" />
      <polyline points="15 7 21 7 21 13" />
    </>
  ),
};

const STORY = [
  {
    time: 'Monday / 09:14',
    title: 'Sent.',
    body: 'The proposal is out. It is clear, useful and exactly what they asked for.',
    tag: 'Out of your hands',
  },
  {
    time: 'Tuesday / 16:30',
    title: 'Buried.',
    body: 'A new project lands. The inbox moves on. The follow-up becomes a maybe.',
    tag: 'No system',
  },
  {
    time: 'Friday / 11:02',
    title: 'Lost.',
    body: 'They hire someone else. Not because the work was worse. Because you disappeared.',
    tag: 'A preventable loss',
  },
];

const BARS = [42, 68, 54, 88, 74, 96, 82, 100, 91, 78, 95, 86];

function SxIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name] || ICONS.code}
    </svg>
  );
}

function AndroidIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 10h10v6.5a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 16.5V10Z" />
      <path d="M8 10a4 4 0 0 1 8 0" />
      <path d="m8.2 4.8-1.4-2M15.8 4.8l1.4-2" />
      <circle cx="10" cy="7.2" r=".7" fill="currentColor" stroke="none" />
      <circle cx="14" cy="7.2" r=".7" fill="currentColor" stroke="none" />
      <path d="M7 13H4.5M19.5 13H17M9 18v2M15 18v2" />
    </svg>
  );
}

function PlayStoreIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#00d3ff" d="M4 3.4v17.2l9.2-8.6L4 3.4Z" />
      <path fill="#00f076" d="M4 3.4 15.7 10l3.7-2.1L4 3.4Z" />
      <path fill="#ffd500" d="M4 20.6 15.7 14l3.7 2.1L4 20.6Z" />
      <path fill="#ff3a44" d="m15.7 10 4.4 2-4.4 2-3.7-2 3.7-2Z" />
    </svg>
  );
}

function ChromeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 3.5 6 14M20.5 12H10M6 14l7 6" />
    </svg>
  );
}

function ShopifyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 8h12l1 12H5L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

function WordPressIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="m4 9 4 10 3-8 3 8 4-10" />
    </svg>
  );
}

const PLATFORMS = [
  { name: 'Android', icon: <AndroidIcon /> },
  { name: 'Google Play', icon: <PlayStoreIcon /> },
  { name: 'Chrome', icon: <ChromeIcon /> },
  { name: 'Shopify', icon: <ShopifyIcon /> },
  { name: 'WordPress', icon: <WordPressIcon /> },
];

function Platforms() {
  return (
    <div className="sx-platforms" aria-label="Platforms we build for">
      <div className="sx-wrap sx-platforms-inner">
        <span className="sx-platforms-label">Built for</span>
        {PLATFORMS.map((platform) => (
          <span className="sx-platform" key={platform.name}>
            {platform.icon}{platform.name}
          </span>
        ))}
      </div>
    </div>
  );
}

const CUSTOMER_IMAGES = [
  { src: '/images/social-face.jpg', label: 'Glow by Parveen', tag: 'Skincare / content' },
  { src: '/images/social-hair.jpg', label: 'Blue Miror', tag: 'Hair / salon' },
  { src: '/images/social-salon.jpg', label: 'Blue Miror', tag: 'Salon / space' },
  { src: '/images/social-glow.jpg', label: 'Glow by Parveen', tag: 'Product / campaign' },
  { src: '/images/social-bm-shelf.jpg', label: 'Blue Miror', tag: 'Retail / shelves' },
  { src: '/images/social-glow-soap.jpg', label: 'Glow by Parveen', tag: 'Handmade / product' },
];

function CustomerWall() {
  const first = [...CUSTOMER_IMAGES, ...CUSTOMER_IMAGES];
  const second = [...CUSTOMER_IMAGES].reverse();
  const secondLoop = [...second, ...second];

  const card = (item, i, row) => (
    <figure className="sx-wall-card" data-wall-card key={`${row}-${item.src}-${i}`}>
      <img src={item.src} alt={`${item.label} - ${item.tag}`} loading="lazy" decoding="async" />
      <figcaption>
        <span>{item.label}</span>
        <small>{item.tag}</small>
      </figcaption>
    </figure>
  );

  return (
    <section className="sx-wall" aria-labelledby="sx-wall-title">
      <div className="sx-wrap sx-section-head" data-reveal>
        <div>
          <span className="sx-eyebrow">07 / The wall</span>
          <h2 className="sx-h2" id="sx-wall-title">
            Real brands.<br /><em>Real faces.</em>
          </h2>
        </div>
        <p className="sx-section-note">
          A few frames from the content, campaigns and brands we build with.
          Different industries, one standard.
        </p>
      </div>

      <div className="sx-wall-marquee">
        <div className="sx-wall-track">
          {first.map((item, i) => card(item, i, 'a'))}
        </div>
      </div>
      <div className="sx-wall-marquee sx-wall-marquee--reverse">
        <div className="sx-wall-track sx-wall-track--reverse">
          {secondLoop.map((item, i) => card(item, i, 'b'))}
        </div>
      </div>

      <div className="sx-wrap sx-wall-proof" data-reveal>
        <div><strong>20+</strong><span>businesses helped</span></div>
        <div><strong>4k → 50k</strong><span>Glow monthly views in 3 months</span></div>
        <div><strong>2</strong><span>cities, one studio</span></div>
      </div>
    </section>
  );
}

const BRANDS = [
  'Blue Miror',
  'Glow by Parveen',
  'Health Harvest',
  'Blossom AC Services',
  'Salwa Beauty Hub',
  'Paws Anex',
];

function Brands() {
  return (
    <div className="sx-brands" aria-label="Brands we have worked with">
      <div className="sx-wrap sx-brands-inner">
        <span className="sx-brands-label">Trusted by</span>
        <div className="sx-brands-marquee">
          <div className="sx-brands-track">
            {[...BRANDS, ...BRANDS].map((brand, i) => (
              <span key={`${brand}-${i}`}>{brand}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Reels() {
  return (
    <section className="sx-reels" aria-labelledby="sx-reels-title">
      <div className="sx-wrap sx-reels-grid">
        <div className="sx-reels-copy" data-reveal>
          <span className="sx-eyebrow">08 / Live, in motion</span>
          <h2 className="sx-h2" id="sx-reels-title">
            The work,<br /><em>running.</em>
          </h2>
          <p className="sx-lede">
            No static mockups. These are the real builds, running on real phones.
            Fast, clear and made to be used.
          </p>
          <div className="sx-reels-metrics">
            <div><strong>4k → 50k</strong><span>monthly views</span></div>
            <div><strong>3</strong><span>months</span></div>
            <div><strong>100%</strong><span>custom</span></div>
          </div>
          <a className="sx-textlink" href="/work/">See all work <span aria-hidden="true">↗</span></a>
        </div>

        <div className="sx-phones">
          <div className="sx-phone sx-phone--one" data-phone>
            <div className="sx-phone-notch" aria-hidden="true" />
            <img src="/images/mobile-blue-miror.jpg" alt="Blue Miror mobile website" loading="lazy" decoding="async" />
            <div className="sx-phone-caption"><span>Blue Miror</span><i>Live</i></div>
          </div>
          <div className="sx-phone sx-phone--two" data-phone>
            <div className="sx-phone-notch" aria-hidden="true" />
            <img src="/images/mobile-glow.jpg" alt="Glow by Parveen mobile website" loading="lazy" decoding="async" />
            <div className="sx-phone-caption"><span>Glow by Parveen</span><i>Live</i></div>
          </div>
          <div className="sx-float-card sx-float-card--one">
            <span>Monthly views</span><strong>50k</strong><i>+1,150%</i>
          </div>
          <div className="sx-float-card sx-float-card--two">
            <span>Built in</span><strong>3 weeks</strong><i>Custom</i>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const words = ['Websites', 'Apps', 'Systems', 'Social', 'SEO', 'Extensions', 'Automation', 'Brand'];
  const group = (hidden = false) => (
    <div className="sx-marquee-group" aria-hidden={hidden || undefined}>
      {words.map((word) => (
        <span key={word}>{word}<i /></span>
      ))}
    </div>
  );
  return (
    <div className="sx-marquee" aria-hidden="true">
      <div className="sx-marquee-track">
        {group()}
        {group(true)}
      </div>
    </div>
  );
}

export default function ScrollHomePage() {
  usePageSeo(homeMeta);
  const data = useSiteData(siteData);
  const root = useRef(null);
  const [activeProject, setActiveProject] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  const { contact, services, systems, projects, processSteps, stats, testimonials, faq } = data;
  const email = contact?.email ?? 'zstech103@gmail.com';
  const phone = contact?.phone ?? '+91 98697 06442';
  const whatsapp = contact?.whatsapp ?? 'https://wa.me/919869706422';

  useEffect(() => {
    document.body.classList.add('sx-home');
    return () => document.body.classList.remove('sx-home');
  }, []);

  useEffect(() => {
    const rootEl = root.current;
    if (!rootEl || typeof IntersectionObserver === 'undefined') return undefined;
    const videos = rootEl.querySelectorAll('video');
    if (!videos.length) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            const play = video.play();
            if (play?.catch) play.catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.25 }
    );
    videos.forEach((video) => observer.observe(video));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const rootEl = root.current;
    if (!rootEl || typeof IntersectionObserver === 'undefined') return undefined;
    const steps = [...rootEl.querySelectorAll('[data-step]')];
    if (!steps.length) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number(entry.target.dataset.step);
          if (Number.isFinite(index)) setActiveStep(index);
        });
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: 0 }
    );
    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const rootEl = root.current;
    if (!rootEl) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let mm;
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(rootEl);

      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .from('[data-hero-fade]', { y: 24, opacity: 0, duration: 0.85, stagger: 0.08 }, 0)
        .from('[data-hero-line]', { yPercent: 115, duration: 1.15, stagger: 0.12 }, 0.08)
        .from('.sx-hero-aside', { x: 40, opacity: 0, duration: 1 }, 0.4)
        .from('.sx-orb', { scale: 0.82, opacity: 0, duration: 1.5 }, 0);

      gsap.to('.sx-hero-copy', {
        yPercent: -8,
        opacity: 0.22,
        ease: 'none',
        scrollTrigger: { trigger: '.sx-hero', start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.sx-orb', {
        yPercent: 16,
        rotate: 18,
        ease: 'none',
        scrollTrigger: { trigger: '.sx-hero', start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.sx-grid', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: '.sx-hero', start: 'top top', end: 'bottom top', scrub: true },
      });

      q('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%' },
        });
      });

      q('[data-story-card]').forEach((card, i) => {
        gsap.from(card, {
          y: 80,
          opacity: 0,
          rotate: i === 1 ? 2 : -2,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 82%' },
        });
      });

      gsap.to('.sx-avatar-stack img', {
        y: (i) => (i % 2 ? -6 : 6),
        duration: 2.4,
        stagger: 0.18,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.from(q('[data-wall-card]'), {
        scale: 0.92,
        opacity: 0,
        duration: 0.8,
        stagger: 0.018,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.sx-wall', start: 'top 78%' },
      });

      gsap.to('.sx-wall-marquee:not(.sx-wall-marquee--reverse)', {
        y: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: '.sx-wall',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.sx-wall-marquee--reverse', {
        y: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: '.sx-wall',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      q('[data-phone]').forEach((phone, i) => {
        gsap.from(phone, {
          opacity: 0,
          scale: 0.9,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.sx-phones', start: 'top 80%' },
        });
        gsap.to(phone, {
          y: i ? -18 : 18,
          rotate: i ? -2 : 2,
          ease: 'none',
          scrollTrigger: {
            trigger: '.sx-reels',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      gsap.from('.sx-float-card', {
        opacity: 0,
        scale: 0.8,
        y: 24,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.sx-phones', start: 'top 76%' },
      });

      gsap.fromTo('.sx-loop-line span', { scaleY: 0 }, {
        scaleY: 1,
        transformOrigin: 'top',
        ease: 'none',
        scrollTrigger: { trigger: '.sx-loop-card', start: 'top 80%', end: 'bottom 55%', scrub: true },
      });

      gsap.from('.sx-loop-step', {
        x: -12,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.sx-loop-card', start: 'top 82%' },
      });

      q('[data-stat]').forEach((el) => {
        const target = Number(el.dataset.stat) || 0;
        const suffix = el.dataset.suffix || '';
        const state = { value: 0 };
        gsap.to(state, {
          value: target,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
          onUpdate: () => {
            el.textContent = `${Math.round(state.value)}${suffix}`;
          },
        });
      });

      gsap.from('[data-bar]', {
        scaleY: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.05,
        transformOrigin: 'bottom',
        scrollTrigger: { trigger: '.sx-console', start: 'top 78%' },
      });

      gsap.from('.sx-console', {
        rotateY: 8,
        rotateX: 4,
        scale: 0.94,
        opacity: 0.5,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.sx-console', start: 'top 82%' },
      });

      mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        const servicesPin = rootEl.querySelector('.sx-services-pin');
        const servicesTrack = rootEl.querySelector('.sx-services-track');
        if (servicesPin && servicesTrack) {
          const distance = () => Math.max(0, servicesTrack.scrollWidth - window.innerWidth + 72);
          gsap.to(servicesTrack, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: '.sx-services',
              start: 'top top',
              end: () => `+=${distance()}`,
              pin: servicesPin,
              scrub: 0.6,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
        }

        const workPin = rootEl.querySelector('.sx-work-pin');
        const workTrack = rootEl.querySelector('.sx-work-track');
        if (workPin && workTrack) {
          const distance = () => Math.max(0, workTrack.scrollWidth - window.innerWidth + 72);
          gsap.to(workTrack, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: '.sx-work',
              start: 'top top',
              end: () => `+=${distance()}`,
              pin: workPin,
              scrub: 0.6,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
        }
      });

      mm.add('(max-width: 899px)', () => {
        q('[data-service-card], [data-work-card]').forEach((el) => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' },
          });
        });
      });
    }, rootEl);

    const refresh = () => ScrollTrigger.refresh();
    const timer = window.setTimeout(refresh, 180);
    window.addEventListener('load', refresh);
    if (document.fonts?.ready) document.fonts.ready.then(refresh);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', refresh);
      if (mm) mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div className="sx" ref={root}>
      <section className="sx-hero" id="hero" aria-labelledby="sx-hero-title">
        <div className="sx-hero-bg" aria-hidden="true">
          <div className="sx-grid" />
          <div className="sx-orb">
            <span className="sx-orb-core" />
            <span className="sx-orb-ring sx-orb-ring--one" />
            <span className="sx-orb-ring sx-orb-ring--two" />
            <span className="sx-orb-ring sx-orb-ring--three" />
            <span className="sx-orb-chip sx-orb-chip--one">Website</span>
            <span className="sx-orb-chip sx-orb-chip--two"><AndroidIcon /> Android</span>
            <span className="sx-orb-chip sx-orb-chip--three">System</span>
            <span className="sx-orb-chip sx-orb-chip--four"><PlayStoreIcon /> Play Store</span>
          </div>
          <div className="sx-scanline" />
        </div>

        <div className="sx-wrap sx-hero-inner">
          <div className="sx-hero-copy">
            <p className="sx-kicker" data-hero-fade>
              <span className="sx-dot" /> ZS Tech / Digital Studio / Hyderabad &amp; Mumbai
            </p>
            <h1 className="sx-hero-title" id="sx-hero-title">
              <span className="sx-line"><span data-hero-line>You built a business.</span></span>
              <span className="sx-line"><span data-hero-line>Not a <em>second job.</em></span></span>
            </h1>
            <p className="sx-hero-sub" data-hero-fade>
              Websites, systems and social that carry the digital weight - so you can
              get back to the work only you can do.
            </p>
            <div className="sx-hero-actions" data-hero-fade>
              <a className="sx-btn sx-btn--primary" href="/contact/">
                Start your next chapter <span aria-hidden="true">↗</span>
              </a>
              <a className="sx-btn sx-btn--ghost" href="#work">See the work</a>
            </div>
            <div className="sx-hero-foot" data-hero-fade>
              <span>Websites</span><span>Apps</span><span>Systems</span><span>Social</span>
            </div>
            <div className="sx-hero-proof" data-hero-fade>
              <span className="sx-avatar-stack" aria-hidden="true">
                <img src="/images/social-face.jpg" alt="" />
                <img src="/images/social-hair.jpg" alt="" />
                <img src="/images/social-salon.jpg" alt="" />
              </span>
              <span>20+ businesses helped</span>
            </div>
          </div>

          <aside className="sx-hero-aside" data-hero-fade>
            <div className="sx-status-card">
              <span className="sx-status-line"><i /> Available for Q1</span>
              <strong>Bring the messy part.</strong>
              <p>We map the system, design the experience and ship it.</p>
              <a href="/contact/">Start a project <span aria-hidden="true">↗</span></a>
            </div>
            <div className="sx-hero-index">01 / 08</div>
          </aside>
        </div>

        <a className="sx-scroll-cue" href="#story">
          <span>Scroll to explore</span><i />
        </a>
      </section>

      <Marquee />
      <Platforms />

      <section className="sx-story" id="story" aria-labelledby="sx-story-title">
        <div className="sx-wrap sx-story-inner">
          <div className="sx-story-sticky" data-reveal>
            <span className="sx-eyebrow">01 / The real problem</span>
            <h2 className="sx-h2" id="sx-story-title">
              Good work.<br /><em>Bad follow-up.</em>
            </h2>
            <p className="sx-lede">
              The business does not disappear because the work is bad. It disappears
              because nobody follows up. ZS Tech builds the digital layer that keeps
              the loop moving.
            </p>

            <div className="sx-loop-card">
              <div className="sx-loop-head">
                <span>The follow-up loop</span>
                <i>stops when they reply</i>
              </div>
              <div className="sx-loop-steps">
                <div className="sx-loop-line"><span /></div>
                <div className="sx-loop-step">
                  <b>Day 0</b><span>Email sent</span>
                </div>
                <div className="sx-loop-step">
                  <b>Day 2</b><span>Follow-up</span>
                </div>
                <div className="sx-loop-step">
                  <b>Day 5</b><span>Follow-up</span>
                </div>
                <div className="sx-loop-step">
                  <b>Day 9</b><span>Follow-up</span>
                </div>
                <div className="sx-loop-step sx-loop-step--reply">
                  <b>Reply</b><span>Loop stops</span>
                </div>
              </div>
              <p className="sx-loop-note">The system remembers. You always press Send.</p>
            </div>
          </div>

          <div className="sx-story-cards">
            {STORY.map((item, i) => (
              <article className="sx-story-card" data-story-card key={item.title} style={{ '--i': i }}>
                <span className="sx-story-time">{item.time}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <span className="sx-story-tag">{item.tag}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sx-services" id="services" aria-labelledby="sx-services-title">
        <div className="sx-services-pin">
          <div className="sx-wrap sx-section-head sx-services-head" data-reveal>
            <div>
              <span className="sx-eyebrow">02 / What we build</span>
              <h2 className="sx-h2" id="sx-services-title">
                One team.<br /><em>Every layer.</em>
              </h2>
            </div>
            <div className="sx-section-note">
              <p>
                The front door, the back office and the way your business shows up.
                Designed to connect, not compete.
              </p>
              <span className="sx-drag-hint">Scroll / drag <span aria-hidden="true">→</span></span>
            </div>
          </div>

          <div className="sx-services-track">
            {services.map((service) => (
              <article className="sx-service-card" data-service-card key={service.id}>
                <div className="sx-service-top">
                  <span className="sx-service-num">{service.num}</span>
                  <span className="sx-service-icon"><SxIcon name={service.icon} /></span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="sx-tags">
                  {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                {service.id === 'business-apps' ? (
                  <div className="sx-service-platforms">
                    <span><AndroidIcon /> Android</span>
                    <span><PlayStoreIcon /> Google Play</span>
                  </div>
                ) : null}
                {service.id === 'business-extensions' ? (
                  <div className="sx-service-platforms">
                    <span><ChromeIcon /> Chrome</span>
                    <span><ShopifyIcon /> Shopify</span>
                    <span><WordPressIcon /> WordPress</span>
                  </div>
                ) : null}
                <a className="sx-textlink" href={`/services/${service.id}/`}>
                  Explore service <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sx-systems" id="systems" aria-labelledby="sx-systems-title">
        <div className="sx-wrap sx-systems-grid">
          <div className="sx-systems-copy" data-reveal>
            <span className="sx-eyebrow">03 / The back office</span>
            <h2 className="sx-h2" id="sx-systems-title">
              Make the busywork<br /><em>disappear.</em>
            </h2>
            <p className="sx-lede">
              Bookings, leads, stock and invoices - connected in one calm system your
              team will actually use. Not another dashboard to maintain.
            </p>
            <ul className="sx-systems-list">
              {systems.map((item) => (
                <li key={item.title}>
                  <span className="sx-system-dot" />
                  <span><b>{item.title}</b>{item.detail}</span>
                </li>
              ))}
            </ul>
            <a className="sx-textlink" href="/systems/">See the systems <span aria-hidden="true">↗</span></a>
          </div>

          <div className="sx-console-wrap">
            <div className="sx-console" data-console>
              <div className="sx-console-bar">
                <span className="sx-console-dots"><i /><i /><i /></span>
                <span>admin.zstech.space</span>
                <span className="sx-live"><i />Live</span>
              </div>
              <div className="sx-console-body">
                <div className="sx-kpis">
                  <div><span>Revenue</span><strong>₹4.8L</strong><i>+18%</i></div>
                  <div><span>Active projects</span><strong>12</strong><i>+3</i></div>
                  <div><span>Outstanding</span><strong>₹86k</strong><i className="down">-6%</i></div>
                </div>
                <div className="sx-chart">
                  {BARS.map((height, i) => (
                    <span key={i} data-bar style={{ height: `${height}%` }} />
                  ))}
                  <div className="sx-chart-line" />
                </div>
                <div className="sx-console-rows">
                  <span><i className="ok" /> New enquiry <b>Blue Miror</b><em>Now</em></span>
                  <span><i className="warm" /> Quote sent <b>Health Harvest</b><em>09:40</em></span>
                  <span><i className="ok" /> Payment received <b>Invoice #0231</b><em>11:05</em></span>
                </div>
              </div>
            </div>
            <div className="sx-console-note">A calm view of a very busy day.</div>
          </div>
        </div>
      </section>

      <section className="sx-work" id="work" aria-labelledby="sx-work-title">
        <div className="sx-work-pin">
          <div className="sx-wrap sx-section-head sx-work-head" data-reveal>
            <div>
              <span className="sx-eyebrow">04 / The proof</span>
              <h2 className="sx-h2" id="sx-work-title">
                Real businesses.<br /><em>Real before-and-after.</em>
              </h2>
            </div>
            <p className="sx-section-note">
              A salon in Mira Road. A dietitian in Hyderabad. A beauty brand from
              4k to 50k views. Different problems, one standard.
            </p>
          </div>

          <div className="sx-work-track">
            {projects.slice(0, 4).map((project) => (
              <article className="sx-work-card" data-work-card key={project.id}>
                <div className="sx-work-media">
                  {project.image ? (
                    <img src={project.image} alt={`${project.name} website preview`} loading="lazy" decoding="async" />
                  ) : (
                    <div className="sx-work-fallback">{project.name}</div>
                  )}
                  <span className="sx-work-tag">{project.tag}</span>
                </div>
                <div className="sx-work-body">
                  <div className="sx-work-meta">
                    <span>{project.year}</span>
                    {project.url ? <span className="sx-live"><i />Live</span> : null}
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.summary || project.description}</p>
                  <span className="sx-work-link">View case study <span aria-hidden="true">↗</span></span>
                </div>
                <button
                  type="button"
                  className="sx-work-hit"
                  aria-label={`View ${project.name} case study`}
                  onClick={() => setActiveProject(project)}
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sx-stats" aria-label="ZS Tech by the numbers">
        <div className="sx-wrap sx-stats-grid">
          {stats.map((stat) => (
            <div className="sx-stat" key={stat.label}>
              <span className="sx-stat-value" data-stat={stat.value} data-suffix={stat.suffix}>0{stat.suffix}</span>
              <span className="sx-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="sx-process" id="process" aria-labelledby="sx-process-title">
        <div className="sx-wrap sx-process-grid">
          <div className="sx-process-aside" data-reveal>
            <span className="sx-eyebrow">05 / The process</span>
            <h2 className="sx-h2" id="sx-process-title">
              From first call<br /><em>to live.</em>
            </h2>
            <p className="sx-lede">
              No mystery, no disappearing act. You always know what is happening,
              what comes next and what it costs.
            </p>
            <div className="sx-process-now" aria-live="polite">
              <span className="sx-process-now-label">Now viewing</span>
              <strong>{processSteps[activeStep]?.num}</strong>
              <div>
                <b>{processSteps[activeStep]?.kick}</b>
                <span>{processSteps[activeStep]?.title}</span>
              </div>
            </div>
            <p className="sx-process-hint">Click any phase to explore it.</p>
          </div>

          <div className="sx-process-list" style={{ '--step-progress': `${((activeStep + 1) / processSteps.length) * 100}%` }}>
            <div className="sx-process-line"><span /></div>
            {processSteps.map((step, i) => {
              const active = activeStep === i;
              return (
                <article
                  className={`sx-step ${active ? 'is-active' : ''}`}
                  data-step={i}
                  key={step.num}
                  role="button"
                  tabIndex={0}
                  aria-expanded={active}
                  onClick={() => setActiveStep(i)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setActiveStep(i);
                    }
                  }}
                >
                  <span className="sx-step-num">{step.num}</span>
                  <div>
                    <span className="sx-step-kick">{step.kick}</span>
                    <h3>{step.title}</h3>
                    <p>{step.detail}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sx-testimonials" aria-labelledby="sx-tst-title">
        <div className="sx-wrap sx-section-head" data-reveal>
          <div>
            <span className="sx-eyebrow">06 / The people</span>
            <h2 className="sx-h2" id="sx-tst-title">
              They stopped<br /><em>worrying.</em>
            </h2>
          </div>
          <p className="sx-section-note">Real owners. Real words. No stock testimonials.</p>
        </div>
        <div className="sx-tst-marquee">
          <div className="sx-tst-track">
            {[...testimonials, ...testimonials].map((item, i) => (
              <figure className="sx-tst-card" key={`${item.name}-${i}`}>
                <span className="sx-quote" aria-hidden="true">“</span>
                <blockquote>{item.text}</blockquote>
                <figcaption>
                  <span className="sx-avatar" style={{ background: item.gradient }}>{item.initials}</span>
                  <span><b>{item.name}</b><small>{item.role}</small></span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CustomerWall />
      <Brands />
      <Reels />

      <section className="sx-about" id="about" aria-labelledby="sx-about-title">
        <div className="sx-wrap sx-about-grid">
          <div className="sx-about-visual" aria-hidden="true" data-reveal>
            <img className="sx-about-img sx-about-img--one" src="/images/social-bm-shelf.jpg" alt="" loading="lazy" decoding="async" />
            <img className="sx-about-img sx-about-img--two" src="/images/social-glow.jpg" alt="" loading="lazy" decoding="async" />
            <img className="sx-about-img sx-about-img--three" src="/images/social-face.jpg" alt="" loading="lazy" decoding="async" />
            <span className="sx-about-badge">Hyderabad<br />India</span>
          </div>
          <div className="sx-about-copy" data-reveal>
            <span className="sx-eyebrow">09 / The studio</span>
            <h2 className="sx-h2" id="sx-about-title">
              A small studio with a<br /><em>long attention span.</em>
            </h2>
            <p className="sx-lede">
              ZS Tech is led by Shaikh Zeeshan, a developer who would rather understand
              your business than sell you a template. Based in Hyderabad, working with
              businesses in Mumbai, across India and internationally.
            </p>
            <p className="sx-about-note">
              ZS Tech (zstech.space) is an independent studio. It is not affiliated with
              ZSTECH LTD (zstech.uk), ZS Tech Industrial Solutions (zstech.com.pk), or
              other companies using a similar name.
            </p>
            <a className="sx-textlink" href="/about/">More about ZS Tech <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section className="sx-faq" id="faq" aria-labelledby="sx-faq-title">
        <div className="sx-wrap sx-faq-grid">
          <div className="sx-faq-aside" data-reveal>
            <span className="sx-eyebrow">10 / Before you ask</span>
            <h2 className="sx-h2" id="sx-faq-title">
              The things every<br /><em>owner asks.</em>
            </h2>
            <p className="sx-lede">Still unsure? Send a message. We usually reply the same day.</p>
            <a className="sx-btn sx-btn--ghost" href={whatsapp} target="_blank" rel="noopener noreferrer">
              Ask on WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="sx-faq-list" data-reveal>
            {faq.map((item, i) => {
              const open = openFaq === i;
              return (
                <div className={`sx-faq-item ${open ? 'is-open' : ''}`} key={item.q}>
                  <button type="button" className="sx-faq-q" aria-expanded={open} onClick={() => setOpenFaq(open ? -1 : i)}>
                    <span>{item.q}</span><i aria-hidden="true" />
                  </button>
                  <div className="sx-faq-a"><p>{item.a}</p></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sx-cta" id="contact" aria-labelledby="sx-cta-title">
        <div className="sx-wrap">
          <div className="sx-cta-panel">
            <div className="sx-cta-orb" aria-hidden="true" />
            <div className="sx-cta-copy" data-reveal>
              <span className="sx-eyebrow">11 / The next chapter</span>
              <h2 className="sx-h2" id="sx-cta-title">
                Let&apos;s make your business<br /><em>easier to run.</em>
              </h2>
              <p className="sx-lede">
                Tell us what is leaking time, where enquiries get lost, or what you
                want to launch next. We reply within 24 hours with a clear next step.
              </p>
              <div className="sx-cta-actions">
                <a className="sx-btn sx-btn--primary" href="/contact/">
                  Start a project <span aria-hidden="true">↗</span>
                </a>
                <a className="sx-btn sx-btn--ghost" href={whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp us
                </a>
              </div>
              <div className="sx-cta-meta">
                <a href={`mailto:${email}`}>{email}</a>
                <a href={`tel:${contact?.phoneRaw ?? '+919869706422'}`}>{phone}</a>
                <span>Hyderabad / Mumbai / Worldwide</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} contact={contact} />
    </div>
  );
}
