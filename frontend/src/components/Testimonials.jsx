import { useRef } from 'react';
import Reveal from './Reveal.jsx';

function TiltCard({ children }) {
  const ref = useRef(null);

  const move = (event) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(x * 5).toFixed(2)}deg`);
  };

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <figure
      ref={ref}
      className="tst tst--3d"
      onMouseMove={move}
      onMouseLeave={reset}
    >
      <span className="tst-star" aria-hidden="true" />
      {children}
    </figure>
  );
}

export default function Testimonials({ testimonials }) {
  return (
    <section className="section" aria-label="Client testimonials">
      <div className="wrap">
        <Reveal className="sec-head sec-head--split">
          <div>
            <span className="kicker">Client love</span>
            <h2 className="sec-title">
              Trusted by real<br />
              <span className="serif">businesses.</span>
            </h2>
          </div>
          <p className="sec-sub">
            Local businesses, real results. Here is what it is like to work
            with us.
          </p>
        </Reveal>

        <div className="tst-grid">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 60}>
              <TiltCard>
                <blockquote>
                  <p>{t.text}</p>
                </blockquote>
                <figcaption className="tst-who">
                  <span className="tw-av" style={{ background: t.gradient }} aria-hidden="true">
                    {t.initials}
                  </span>
                  <span>
                    <span className="tw-name">{t.name}</span>
                    <span className="tw-role" style={{ display: 'block' }}>{t.role}</span>
                  </span>
                </figcaption>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
