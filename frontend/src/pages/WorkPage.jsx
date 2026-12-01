import siteData from '../../../backend/data/siteData.js';
import { sectionSeo } from '../data/pages.js';
import usePageSeo from '../lib/usePageSeo.js';
import PageHero from '../components/PageHero.jsx';
import Work from '../components/Work.jsx';

export default function WorkPage() {
  const { contact } = siteData;
  usePageSeo(sectionSeo('work'));

  return (
    <>
      <PageHero
        kicker="Selected work"
        title={<>Real projects, <span className="serif">real results.</span></>}
        lead="Recent website builds for local businesses, with app and system case studies available on request. Open any card for the full story."
        actions={
          <>
            <a className="btn btn-primary" href="/contact/">Start a project</a>
            <a className="btn btn-ghost" href="/services/">Explore services</a>
          </>
        }
      />
      <Work projects={siteData.projects} contact={contact} standalone />
    </>
  );
}
