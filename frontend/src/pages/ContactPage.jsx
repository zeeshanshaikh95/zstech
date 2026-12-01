import siteData from '../../../backend/data/siteData.js';
import { sectionSeo } from '../data/pages.js';
import usePageSeo from '../lib/usePageSeo.js';
import PageHero from '../components/PageHero.jsx';
import Contact from '../components/Contact.jsx';

export default function ContactPage() {
  const { contact } = siteData;
  usePageSeo(sectionSeo('contact'));

  return (
    <>
      <PageHero
        kicker="Get in touch"
        title={<>Let&apos;s build what <span className="serif">your business needs.</span></>}
        lead="Tell us about the website, app or system you have in mind. We reply within 24 hours with ideas, a timeline and a fixed price."
        actions={
          <>
            <a className="btn btn-primary" href={`mailto:${contact.email}`}>Email us</a>
            <a className="btn btn-ghost" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </>
        }
      />
      <Contact contact={contact} standalone />
    </>
  );
}
