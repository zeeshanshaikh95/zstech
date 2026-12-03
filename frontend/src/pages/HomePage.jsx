import siteData from '../../../backend/data/siteData.js';
import { homeMeta } from '../data/pages.js';
import usePageSeo from '../lib/usePageSeo.js';
import useSiteData from '../lib/useSiteData.js';

import Hero from '../components/Hero.jsx';
import ImageMarquee from '../components/ImageMarquee.jsx';
import StoryProblem from '../components/StoryProblem.jsx';
import StoryShift from '../components/StoryShift.jsx';
import StoryRail from '../components/StoryRail.jsx';
import Services from '../components/Services.jsx';
import Systems from '../components/Systems.jsx';
import Work from '../components/Work.jsx';
import Clients from '../components/Clients.jsx';
import Social from '../components/Social.jsx';
import Process from '../components/Process.jsx';
import Stats from '../components/Stats.jsx';
import Entity from '../components/Entity.jsx';
import Testimonials from '../components/Testimonials.jsx';
import FAQ from '../components/FAQ.jsx';
import Contact from '../components/Contact.jsx';

export default function HomePage() {
  usePageSeo(homeMeta);
  const data = useSiteData(siteData);
  const { contact } = data;

  return (
    <>
      <StoryRail />
      <Hero />
      <ImageMarquee />
      <StoryProblem />
      <StoryShift />
      <Services services={data.services} />
      <Systems systems={data.systems} />
      <Work projects={data.projects} contact={contact} />
      <Clients />
      <Social social={data.socialMedia} />
      <Process steps={data.processSteps} />
      <Stats stats={data.stats} />
      <Entity contact={contact} />
      <Testimonials testimonials={data.testimonials} />
      <FAQ faq={data.faq} contact={contact} />
      <Contact contact={contact} />
    </>
  );
}
