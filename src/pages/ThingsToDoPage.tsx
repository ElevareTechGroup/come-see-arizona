import { photoSrc } from '../data/photos';
import Photo from '../components/Photo';
import { Link } from 'react-router-dom';
import SEOHead from '../components/seo/SEOHead';
import MonthPlanner from '../components/MonthPlanner';
import ClosingBand from '../components/ClosingBand';
import {
  THINGS_TO_DO_CATEGORIES,
  MAIN_PAGE_FAQS,
} from '../data/thingsToDo';
import { GUIDE_INTROS, STATEWIDE_STORIES } from '../data/statewideStories';
import { directionsUrl } from '../data/cityThings';

const HERO_IMAGE =
  photoSrc('horseshoe', 1920);

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Things to Do in Arizona',
  description:
    'Checked places to go across Arizona, from Sedona trails and the Heard Museum to all ten spring training ballparks, with directions to each.',
  url: 'https://comeseearizona.com/things-to-do',
  publisher: {
    '@type': 'Organization',
    name: 'Come See Arizona',
    url: 'https://comeseearizona.com',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: MAIN_PAGE_FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export default function ThingsToDoPage() {
  return (
    <>
      <SEOHead
        title="Things to Do in Arizona | Come See Arizona"
        description="Checked places to go across Arizona, from Sedona trails and the Heard Museum to all ten spring training ballparks, with directions to each."
        canonical="/things-to-do"
        schema={[webPageSchema, faqSchema]}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Things to Do', url: '/things-to-do' },
        ]}
      />

      {/* Hero Section */}
      <div className="explore-hero hero-tall hero-bright">
        <div className="explore-hero-bg">
          <Photo src={HERO_IMAGE} alt="Horseshoe Bend, near Page" className="card-img" credit priority sizes="(max-width: 900px) 200vw, 100vw" />
        </div>
        <div className="explore-hero-overlay" />
        <div className="explore-hero-content">
          <div className="breadcrumb-hero">
            <Link to="/">Home</Link> &nbsp;&gt;&nbsp; Things to Do
          </div>
          <h1>Things to Do in Arizona</h1>
          <p className="hero-subtitle">
            Pick your month, and start in the right place.
          </p>
        </div>
      </div>

      <MonthPlanner />

      <div className="explore-container">
        <h2 className="feature-heading stories-heading">Five trips to build a visit around</h2>
      </div>

      {STATEWIDE_STORIES.map((story) => (
        <section className={`feature feature-${story.layout}`} key={story.id} id={story.id}>
          <div className="feature-photos">
            {story.photos.map((key) => (
              <div className="feature-photo" key={key}>
                <Photo src={photoSrc(key, 1920)} credit sizes={story.layout === 'wide' ? '100vw' : '(max-width: 900px) 100vw, 55vw'} />
              </div>
            ))}
          </div>
          <div className="feature-text">
            <h2>{story.title}</h2>
            <div className="feature-body">
              {story.body.map((p) => <p key={p}>{p}</p>)}
            </div>
            <dl className="feature-facts">
              {story.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.text}</dd>
                </div>
              ))}
            </dl>
            <div className="feature-links">
              <a className="outing-directions" href={directionsUrl(story.directions.place)}>{story.directions.label}</a>
              <Link to={story.link.to}>{story.link.label}</Link>
            </div>
          </div>
        </section>
      ))}

      {/* Guides by interest */}
      <div className="explore-section alt-bg">
        <div className="explore-container">
          <h2 className="feature-heading">Ten guides to the rest of the state</h2>
          <div className="guide-grid">
            {GUIDE_INTROS.map(({ slug, text }) => {
              const category = THINGS_TO_DO_CATEGORIES.find((c) => c.slug === slug);
              return category && (
                <Link to={`/things-to-do/${slug}`} className="guide-card" key={slug}>
                  <Photo src={category.heroImage} alt={category.name} sizes="(max-width: 700px) 100vw, 50vw" />
                  <h3>{category.name}</h3>
                  <p>{text}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <ClosingBand />

      {/* FAQ Section */}
      <div className="explore-section alt-bg">
        <div className="explore-container-narrow">
          <div className="explore-faq-section">
            <h2 className="explore-faq-title">Frequently Asked Questions</h2>
            {MAIN_PAGE_FAQS.map((faq, i) => (
              <details className="explore-faq" key={i}>
                <summary>
                  {faq.question}
                  <span className="faq-icon">+</span>
                </summary>
                <div className="faq-answer">{faq.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
