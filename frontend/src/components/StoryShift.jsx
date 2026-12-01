import { Fragment } from 'react';
import Reveal from './Reveal.jsx';

const ROWS = [
  {
    before: 'A website that looks fine but does not sell.',
    after: 'A website that turns attention into enquiries.',
  },
  {
    before: 'Leads scattered across WhatsApp, calls and notebooks.',
    after: 'Every lead in one place, with the next step clear.',
  },
  {
    before: 'Bookings, stock and invoices in three different tabs.',
    after: 'One system that runs the day while you work.',
  },
  {
    before: 'Social posting whenever there is time.',
    after: 'A content system that shows up every week.',
  },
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
            We connect the front door to the back office, and the back office to
            the follow-up. The result is quieter than you would expect.
          </p>
        </Reveal>

        <Reveal>
          <div className="shift-grid">
            <div className="shift-col shift-col--before">
              <span className="shift-label">Before</span>
              {ROWS.map((row) => (
                <p className="shift-row" key={row.before}>{row.before}</p>
              ))}
            </div>
            <div className="shift-col shift-col--after">
              <span className="shift-label">After</span>
              {ROWS.map((row) => (
                <p className="shift-row" key={row.after}>{row.after}</p>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="shift-flow" aria-label="One connected flow from enquiry to review">
            {FLOW.map((step, index) => (
              <Fragment key={step}>
                <span>{step}</span>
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
