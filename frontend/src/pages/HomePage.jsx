import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import siteData from '../../../backend/data/siteData.js';
import { homeMeta } from '../data/pages.js';
import usePageSeo from '../lib/usePageSeo.js';
import useSiteData from '../lib/useSiteData.js';

import LandingHero from '../components/landing/LandingHero.jsx';
import {
  LandingContact,
  LandingIntro,
  LandingProcess,
  LandingServices,
  LandingVoices,
  LandingWork,
} from '../components/landing/LandingSections.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  usePageSeo(homeMeta);
  const data = useSiteData(siteData);
  const rootRef = useRef(null);
  const { contact } = data;

  useEffect(() => {
    document.documentElement.classList.add('lp-home');
    return () => document.documentElement.classList.remove('lp-home');
  }, []);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const root = rootRef.current;
    if (!root) return undefined;

    const context = gsap.context(() => {
      gsap.from('.lp-hero-kicker, .lp-hero-fade', {
        y: 18,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
      });
      gsap.from('.lp-word-back', {
        y: 70,
        opacity: 0,
        duration: 1.15,
        ease: 'power3.out',
      });
      gsap.from('.lp-word-front', {
        y: 55,
        opacity: 0,
        duration: 1.2,
        delay: 0.08,
        ease: 'power3.out',
      });
      gsap.from('.lp-hero-canvas', {
        scale: 0.78,
        opacity: 0,
        duration: 1.3,
        delay: 0.08,
        ease: 'power3.out',
      });

      gsap.to('.lp-word-back', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: '.lp-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.lp-word-front', {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: '.lp-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.lp-hero-canvas', {
        yPercent: -10,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: '.lp-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.utils.toArray('.lp-reveal').forEach((element) => {
        gsap.from(element, {
          y: 34,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.lp-project-media img').forEach((image) => {
        gsap.fromTo(
          image,
          { scale: 1.08 },
          {
            scale: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: image,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh, { once: true });
    const timer = window.setTimeout(refresh, 450);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', refresh);
      context.revert();
    };
  }, []);

  return (
    <div className="lp-page" ref={rootRef}>
      <LandingHero contact={contact} />
      <div className="lp-dark">
        <LandingIntro stats={data.stats} />
        <LandingServices services={data.services} />
        <LandingWork projects={data.projects} />
        <LandingProcess steps={data.processSteps} />
        <LandingVoices testimonials={data.testimonials} faq={data.faq} />
        <LandingContact contact={contact} />
      </div>
    </div>
  );
}
