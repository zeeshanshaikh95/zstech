import siteData from '../../../backend/data/siteData.js';
import { sectionSeo } from '../data/pages.js';
import usePageSeo from '../lib/usePageSeo.js';
import useSiteData from '../lib/useSiteData.js';
import PageHero from '../components/PageHero.jsx';
import Services from '../components/Services.jsx';

export default function ServicesPage() {
  usePageSeo(sectionSeo('services'));
  const data = useSiteData(siteData);

  return (
    <>
      <PageHero
        kicker="What we do"
        title={<>Services for the whole <span className="serif">digital side.</span></>}
        lead="Websites, apps, extensions, custom systems, social media and SEO — one team for everything your business needs online and behind the scenes."
        actions={
          <>
            <a className="btn btn-primary" href="/contact/">Start a project</a>
            <a className="btn btn-ghost" href="/work/">See our work</a>
          </>
        }
      />
      <Services services={data.services} standalone />
    </>
  );
}
