import siteData from '../../../backend/data/siteData.js';
import { sectionSeo } from '../data/pages.js';
import usePageSeo from '../lib/usePageSeo.js';
import PageHero from '../components/PageHero.jsx';
import Process from '../components/Process.jsx';
import Stats from '../components/Stats.jsx';

export default function ProcessPage() {
  usePageSeo(sectionSeo('process'));

  return (
    <>
      <PageHero
        kicker="How it works"
        title={<>From first call <span className="serif">to live.</span></>}
        lead="A clear four-step process. You always know what is happening, what comes next, and when it ships."
        actions={
          <>
            <a className="btn btn-primary" href="/contact/">Book a discovery call</a>
            <a className="btn btn-ghost" href="/services/">Explore services</a>
          </>
        }
      />
      <Process steps={siteData.processSteps} standalone />
      <Stats stats={siteData.stats} />
    </>
  );
}
