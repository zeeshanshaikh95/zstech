import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal.jsx';

const reduceMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const easeOut = (t) => 1 - Math.pow(1 - t, 3);

export default function Stats({ stats }) {
  const ref = useRef(null);
  const started = useRef(false);
  const frame = useRef(0);
  const [values, setValues] = useState(() =>
    stats.map((stat) => (reduceMotion() ? stat.value : 0))
  );
  const [finished, setFinished] = useState(reduceMotion);

  useEffect(() => {
    if (finished) return undefined;

    const start = () => {
      if (started.current) return;
      started.current = true;

      const begin = performance.now();
      const duration = 1400;
      const tick = (now) => {
        const progress = Math.min(1, (now - begin) / duration);
        const eased = easeOut(progress);
        setValues(stats.map((stat) => Math.round(stat.value * eased)));
        if (progress < 1) {
          frame.current = requestAnimationFrame(tick);
        } else {
          setFinished(true);
        }
      };
      frame.current = requestAnimationFrame(tick);
    };

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      start();
      return () => cancelAnimationFrame(frame.current);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        start();
      },
      { threshold: 0.35 }
    );
    observer.observe(el);

    // Safety net: never leave the numbers at zero if the observer is throttled.
    const fallback = window.setTimeout(() => {
      if (document.visibilityState === 'visible') start();
    }, 4000);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
      cancelAnimationFrame(frame.current);
    };
  }, [stats, finished]);

  return (
    <section id="stats" className="section--soft" aria-label="By the numbers">
      <div className="wrap" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
        <div className="stats-grid" ref={ref}>
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80}>
              <div className="stat">
                <span className="sn">
                  {finished ? stat.value : values[i]}
                  {stat.suffix}
                </span>
                <span className="sl">{stat.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
