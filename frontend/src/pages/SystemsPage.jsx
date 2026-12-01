import siteData from '../../../backend/data/siteData.js';
import { sectionSeo } from '../data/pages.js';
import usePageSeo from '../lib/usePageSeo.js';
import PageHero from '../components/PageHero.jsx';
import Systems from '../components/Systems.jsx';

export default function SystemsPage() {
  usePageSeo(sectionSeo('systems'));

  return (
    <>
      <PageHero
        kicker="Custom software"
        title={<>Systems built around <span className="serif">your business.</span></>}
        lead="Off-the-shelf tools force you to work their way. We build the CRM, booking, inventory, billing and automation systems your team actually needs."
        actions={
          <>
            <a className="btn btn-primary" href="/contact/">Map my workflow</a>
            <a className="btn btn-ghost" href="/services/">All services</a>
          </>
        }
      />
      <Systems systems={siteData.systems} standalone />
    </>
  );
}
