import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Photo from '../components/Photo';
import AnswerBlock from '../components/AnswerBlock';
import ClosingBand from '../components/ClosingBand';
import SEOHead from '../components/seo/SEOHead';
import { ARTICLES } from '../data/articles';
import { ITINERARIES } from '../data/itineraries';
import { photoSrc } from '../data/photos';
import { siteConfig } from '../data/siteConfig';

const TOWNS = ['sedona-red-rocks', 'flagstaff-mountain-town', 'bisbee-artistic-colony', 'prescott-old-west'];
const SUBJECTS = Object.keys(ARTICLES).filter((slug) => !TOWNS.includes(slug));
const description = 'Arizona travel guides: three-day trips with the driving worked out, guides to Sedona, Flagstaff, Bisbee and Prescott, and articles on Route 66, hiking, ruins, resorts and art.';

const PLANNING = [
  { to: '/things-to-do', title: 'Month by month', text: 'What the weather does and what is on in each month of the year, in the desert and in the mountains.' },
  { to: '/events', title: 'Events', text: 'Festivals, rodeos, art fairs and spring training, with the dates for the season ahead.' },
  { to: '/where-to-stay', title: 'Where to stay', text: 'Hotels, historic inns and campgrounds, with the ones being rebuilt this season.' },
  { to: '/tourist-info', title: 'Before you come', text: 'Airports, driving, dust storms, tribal land and the visitor centers that are still open.' },
];

function ArticleCards({ slugs, children }: { slugs: string[]; children?: ReactNode }) {
  return (
    <div className="guide-grid guide-grid-even">
      {slugs.map((slug) => (
        <Link to={`/articles/${slug}`} className="guide-card" key={slug}>
          <Photo src={photoSrc(ARTICLES[slug].hero)} alt={ARTICLES[slug].title} sizes="(max-width: 700px) 100vw, 25vw" />
          <h3>{ARTICLES[slug].title}</h3>
          <p>{ARTICLES[slug].tagline}</p>
        </Link>
      ))}
      {children}
    </div>
  );
}

export default function TravelGuidesPage() {
  return (
    <>
      <SEOHead
        title="Arizona Travel Guides | Come See Arizona"
        description={description}
        canonical="/travel-guides"
        image={photoSrc('antelope')}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Arizona Travel Guides',
          description,
          url: `${siteConfig.siteUrl}/travel-guides`,
        }}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Travel Guides', url: '/travel-guides' },
        ]}
      />

      <div className="explore-hero hero-tall hero-bright">
        <div className="explore-hero-bg">
          <Photo src={photoSrc('antelope', 1920)} alt="Antelope Canyon" className="card-img" credit priority sizes="(max-width: 900px) 200vw, 100vw" />
        </div>
        <div className="explore-hero-overlay" />
        <div className="explore-hero-content">
          <div className="breadcrumb-hero">
            <Link to="/">Home</Link> &nbsp;&gt;&nbsp; Travel Guides
          </div>
          <h1 className="trip-title">Arizona travel guides</h1>
          <p className="hero-subtitle">Whole trips, single towns and subjects worth a detour</p>
        </div>
      </div>

      <div className="explore-container guides-intro">
          <AnswerBlock answer="Start with the trips if you have a few days and want the driving worked out for you. If you already know where you are going, the town guides tell you what to do when you get there. The rest are for people with a particular interest, whether that is old hotels, ruins or a long road." />
          <nav className="page-menu" aria-label="On this page">
            <a href="#trips">Three-day trips</a>
            <a href="#towns">Four towns</a>
            <a href="#subjects">By subject</a>
            <a href="#planning">Planning</a>
          </nav>
      </div>

      <section className="explore-section alt-bg guide-shelf" id="trips">
        <div className="explore-container">
          <h2 className="feature-heading">Three-day trips</h2>
          <div className="guide-grid guide-grid-even guide-grid-three">
            {Object.entries(ITINERARIES).map(([slug, trip]) => (
              <Link to={`/itineraries/${slug}`} className="guide-card" key={slug}>
                <Photo src={photoSrc(trip.hero)} alt={trip.title} sizes="(max-width: 700px) 100vw, 33vw" />
                <h3>{trip.title}</h3>
                <p>{trip.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="explore-section guide-shelf" id="towns">
        <div className="explore-container">
          <h2 className="feature-heading">Four towns</h2>
          <ArticleCards slugs={TOWNS} />
        </div>
      </section>

      <section className="explore-section alt-bg guide-shelf" id="subjects">
        <div className="explore-container">
          <h2 className="feature-heading">By subject</h2>
          <ArticleCards slugs={SUBJECTS}>
            <Link to="/trails" className="guide-card">
              <Photo src={photoSrc('brightangel')} alt="Bright Angel Trail" sizes="(max-width: 700px) 100vw, 25vw" />
              <h3>Where to Hike in Arizona</h3>
              <p>Forty-seven trails, and which of them are open</p>
            </Link>
          </ArticleCards>
        </div>
      </section>

      <section className="explore-section guide-shelf" id="planning">
        <div className="explore-container">
          <h2 className="feature-heading">Planning</h2>
          <ul className="trip-stops">
            {PLANNING.map(({ to, title, text }) => (
              <li key={to}>
                <h3><Link to={to}>{title}</Link></h3>
                <p className="entry-text">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
