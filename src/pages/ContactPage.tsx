import { Link } from 'react-router-dom';
import SEOHead from '../components/seo/SEOHead';
import { PlaceHero, Band } from '../components/PlaceParts';
import AnswerBlock from '../components/AnswerBlock';
import { photoSrc } from '../data/photos';
import { siteConfig } from '../data/siteConfig';

const EMAIL = 'info@comeseearizona.com';
const CRUMBS = [{ name: 'Home', url: '/' }, { name: 'Contact', url: '/contact' }];

export default function ContactPage() {
  return (
    <>
      <SEOHead
        title="Contact Us | Come See Arizona"
        description="How to reach Come See Arizona with a correction, a travel question or a press request, and how to reach Incyte Realty about buying or selling a home."
        canonical="/contact"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact Come See Arizona',
          url: `${siteConfig.siteUrl}/contact`,
          publisher: { '@type': 'Organization', name: siteConfig.siteName, url: siteConfig.siteUrl, email: EMAIL },
        }}
        breadcrumbs={CRUMBS}
      />

      <PlaceHero image={photoSrc('mcdowell', 1920)} alt="McDowell Sonoran Preserve, Scottsdale" crumbs={CRUMBS} title="Write to us" tagline="Corrections are especially welcome" />

      <div className="explore-container guide-open contact-open">
        <div>
          <AnswerBlock answer="Trails close, restaurants move and hours change, and the people who notice first are usually the ones standing at the locked door. If something here is wrong, or if you have a question about a trip or a move that these pages do not answer, we would like to hear from you." />
        </div>
        <div className="trail-filter">
          <p>Email</p>
          <a className="contact-address" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <p className="contact-note">For a correction, please include the address of the page and what you found instead.</p>
        </div>
      </div>

      <Band title="What are you writing about?" tint>
        <div className="contact-topics">
          <div>
            <h3>A mistake on the site</h3>
            <p>Tell us which page and what has changed, with a link or a photograph if you have one. We will check it and correct the page.</p>
            <a href={`mailto:${EMAIL}?subject=Correction`}>Send a correction</a>
          </div>
          <div>
            <h3>Buying or selling a home</h3>
            <p>This site is published by {siteConfig.brokerageName}. {siteConfig.leaderName}, its designated broker and owner, has personally sold 2,688 homes across the Valley. For a question about a house, a neighborhood or a commute, go straight to the brokerage.</p>
            <a href="https://www.incyterealty.com/contact" target="_blank" rel="noopener noreferrer">Contact Incyte Realty</a>
          </div>
          <div>
            <h3>Press, photographs and events</h3>
            <p>Write to us about using something from the site, about a photograph that is yours, or about an event that belongs on the calendar. We do not charge for listings, and nobody can pay to be recommended.</p>
            <a href={`mailto:${EMAIL}?subject=Press%20or%20event`}>Write about press or an event</a>
          </div>
        </div>
      </Band>

      <Band title="It may be answered already">
        <div className="city-prose">
          <p>Weather, driving, park fees and getting around are on the <Link to="/tourist-info">visitor information</Link> page. Current closures are marked in the <Link to="/trails">list of trails</Link>, and what is on this week is in the <Link to="/events">events calendar</Link>.</p>
          <p>For a trip with the days already worked out, see the <Link to="/itineraries">itineraries</Link>. For home prices, schools and neighborhoods, start with the <Link to="/explore">communities</Link> page.</p>
        </div>
      </Band>
    </>
  );
}
