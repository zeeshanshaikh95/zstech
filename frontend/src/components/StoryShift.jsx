import { Fragment } from 'react';
import Reveal from './Reveal.jsx';

const ROWS = [
  { before: 'Looks fine. Does not sell.', after: 'Turns attention into enquiries.' },
  { before: 'Leads everywhere. Follow-up nowhere.', after: 'One place. Next step clear.' },
  { before: 'Bookings, stock, invoices. Three tabs.', after: 'One system runs the day.' },
  { before: 'Posting when there is time.', after: 'Content that shows up weekly.' },
];

const FLOW = ['Enquiry', 'Booking', 'Payment', 'Follow-up', 'Review'];

export default function StoryShift() {
  return (
    <section id="shift" className="story-shift" aria-labelledby="shift-title">
      <div className="wrap">
        <Reveal className="shift-head">
          <span className="kicker">What changes</span>
          <h2 className="sec-title" id="shift-title">
            One enquiry. One flow.<br />
            <span className="serif">No chasing.</span>
          </h2>
          <p className="shift-lead">
            Connect the front door to the back office, and the back office to the
            follow-up. The result is quieter than you would expect.
          </p>
        </Reveal>

        <div className="shift-grid">
          <Reveal className="shift-col shift-col--before" variant="left">
            <span className="shift-label">Before</span>
            {ROWS.map((row) => (
              <p className="shift-row" key={row.before}>{row.before}</p>
            ))}
          </Reveal>
          <Reveal className="shift-col shift-col--after" variant="right" delay={100}>
            <span className="shift-label">After</span>
            {ROWS.map((row) => (
              <p className="shift-row" key={row.after}>{row.after}</p>
            ))}
          </Reveal>
        </div>

        <Reveal className="shift-photo" variant="zoom" delay={80}>
          <img
            src="/images/shift-after.jpg"
            alt="Herbal skincare products from Glow by Parveen"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <span>After</span>
            A store that sells while you sleep.
          </figcaption>
        </Reveal>

        <Reveal>
          <div className="shift-flow" aria-label="One connected flow from enquiry to review">
            {FLOW.map((step, index) => (
              <Fragment key={step}>
                <span style={{ '--chip-delay': `${index * 90}ms` }}>{step}</span>
                {index < FLOW.length - 1 ? <i aria-hidden="true">→</i> : null}
              </Fragment>
            ))}
          </div>
          <div className="shift-foot">
            <p className="shift-note">
              Less duct tape. <b>More momentum.</b>
            </p>
            <a href="/work/" className="textlink">
              See it in a real project <span className="arr" aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
