import Reveal from './Reveal.jsx';

const SCENES = [
  {
    time: '07:12',
    text: 'A message comes in. You see it at lunch. The customer already booked someone else.',
  },
  {
    time: '11:30',
    text: 'Someone asks for a price. You send a voice note. Tomorrow, they ask again.',
  },
  {
    time: '16:45',
    text: 'Your best work lives in your phone gallery. Your website still says 2023.',
  },
  {
    time: '23:10',
    text: 'The shop is closed. You are still awake, updating a spreadsheet.',
  },
];

export default function StoryProblem() {
  return (
    <section id="story" className="story-problem" aria-labelledby="story-problem-title">
      <div className="wrap story-split">
        <Reveal className="story-aside">
          <span className="kicker">The part nobody warns you about</span>
          <h2 className="sec-title" id="story-problem-title">
            The work is good.<br />
            <span className="serif">The wiring is the problem.</span>
          </h2>
          <p className="story-lead">
            You did not start a business to chase DMs, rebuild spreadsheets or
            explain your prices five times a day. But when everything is
            disconnected, that is exactly where the hours go.
          </p>
          <p className="story-truth">
            Nothing here is a talent problem.{' '}
            <span className="serif">It is a wiring problem.</span>
          </p>
        </Reveal>

        <Reveal className="scene-list">
          {SCENES.map((scene) => (
            <div className="scene" key={scene.time}>
              <span className="scene-time">{scene.time}</span>
              <p className="scene-copy">{scene.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
