import { Link } from 'react-router-dom';
import Photo from '../components/Photo';
import AnswerBlock from '../components/AnswerBlock';
import ClosingBand from '../components/ClosingBand';
import SEOHead from '../components/seo/SEOHead';
import { ITINERARIES } from '../data/itineraries';
import { photoSrc } from '../data/photos';
import { siteConfig } from '../data/siteConfig';

const trips = Object.entries(ITINERARIES);
const description = 'Six three-day trips in Arizona with drive times, opening days and directions to every stop: the Grand Canyon, Tucson, Tombstone and Bisbee, museums, food, golf and a trip with kids.';

const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Three-day Arizona itineraries',
  description,
  numberOfItems: trips.length,
  itemListElement: trips.map(([slug, trip], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: trip.title,
    url: `${siteConfig.siteUrl}/itineraries/${slug}`,
  })),
};

export default function ItinerariesLandingPage() {
  return (
    <>
      <SEOHead
        title="Arizona Itineraries: Six Three-Day Trips | Come See Arizona"
        description={description}
        canonical="/itineraries"
        schema={itemListSchema}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Itineraries', url: '/itineraries' },
        ]}
      />

      <div className="explore-hero hero-tall hero-bright">
        <div className="explore-hero-bg">
          <Photo src={photoSrc('monumentvalley', 1920)} alt="Sunrise at Monument Valley" className="card-img" credit priority sizes="(max-width: 900px) 200vw, 100vw" />
        </div>
        <div className="explore-hero-overlay" />
        <div className="explore-hero-content">
          <div className="breadcrumb-hero">
            <Link to="/">Home</Link> &nbsp;&gt;&nbsp; Itineraries
          </div>
          <h1>Three Days in Arizona</h1>
          <p className="hero-subtitle">Six trips with the driving worked out</p>
        </div>
      </div>

      <AnswerBlock answer="Three days is enough to see one part of Arizona well. Each of these trips keeps to a single region, or to a loop that does not double back, and tells you how long the drives really are, which days things are closed and what to reserve before you leave home." />

      <section className="explore-section trips">
        <div className="explore-container">
          <div className="guide-grid">
            {trips.map(([slug, trip]) => (
              <Link to={`/itineraries/${slug}`} className="guide-card" key={slug}>
                <Photo src={photoSrc(trip.hero)} alt={trip.title} sizes="(max-width: 700px) 100vw, 50vw" />
                <h2>{trip.title}</h2>
                <p>{trip.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
