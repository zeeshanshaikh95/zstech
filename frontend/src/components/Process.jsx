import Reveal from './Reveal.jsx';

export default function Process({ steps, standalone = false }) {
  return (
    <section id="process" className="section">
      <div className="wrap">
        {!standalone ? (
          <Reveal className="sec-head sec-head--split">
            <div>
              <span className="kicker">Chapter 05 · The path</span>
              <h2 className="sec-title">
                From first call<br />
                to <span className="serif">live.</span>
              </h2>
            </div>
            <p className="sec-sub">
              No black boxes. No vanishing acts. A clear four-step path, with
              you approving every turn.
            </p>
          </Reveal>
        ) : null}

        <div className="proc-grid">
          {steps.map((step, i) => (
            <Reveal key={step.num} delay={i * 70}>
              <div className="step">
                <span className="step-num">{step.num} — {step.kick}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
