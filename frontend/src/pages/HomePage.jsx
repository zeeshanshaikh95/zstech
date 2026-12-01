import siteData from '../../../backend/data/siteData.js';
import { homeMeta } from '../data/pages.js';
import usePageSeo from '../lib/usePageSeo.js';

import Hero from '../components/Hero.jsx';
import Marquee from '../components/Marquee.jsx';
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
  const { contact } = siteData;

  return (
    <>
      <StoryRail />
      <Hero />
      <Marquee items={siteData.marqueeItems} />
      <StoryProblem />
      <StoryShift />
      <Services services={siteData.services} />
      <Systems systems={siteData.systems} />
      <Work projects={siteData.projects} contact={contact} />
      <Clients />
      <Social social={siteData.socialMedia} />
      <Process steps={siteData.processSteps} />
      <Stats stats={siteData.stats} />
      <Entity contact={contact} />
      <Testimonials testimonials={siteData.testimonials} />
      <FAQ faq={siteData.faq} contact={contact} />
      <Contact contact={contact} />
    </>
  );
}
