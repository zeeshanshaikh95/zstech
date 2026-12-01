import siteData from '../../../backend/data/siteData.js';
import { sectionSeo } from '../data/pages.js';
import usePageSeo from '../lib/usePageSeo.js';
import PageHero from '../components/PageHero.jsx';
import Social from '../components/Social.jsx';

export default function SocialPage() {
  usePageSeo(sectionSeo('social'));

  return (
    <>
      <PageHero
        kicker="Social media"
        title={<>Your socials, <span className="serif">handled.</span></>}
        lead="Content strategy, polished video editing, posting and community management — so your brand shows up every week without you touching it."
        actions={
          <>
            <a className="btn btn-primary" href="/contact/">Get a social plan</a>
            <a className="btn btn-ghost" href="/work/">See our work</a>
          </>
        }
      />
      <Social social={siteData.socialMedia} standalone />
    </>
  );
}
