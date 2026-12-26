import { useParams, Link } from 'react-router-dom';
import Photo from '../components/Photo';
import AnswerBlock from '../components/AnswerBlock';
import ClosingBand from '../components/ClosingBand';
import NotFound from './NotFound';
import SEOHead from '../components/seo/SEOHead';
import { buildItinerarySchema } from '../components/seo/schema';
import { directionsUrl } from '../data/cityThings';
import { ITINERARIES } from '../data/itineraries';
import { photoSrc } from '../data/photos';

export default function ItineraryPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const trip = ITINERARIES[slug];
  if (!trip) return <NotFound />;

  const url = `/itineraries/${slug}`;
  const others = Object.keys(ITINERARIES).filter((s) => s !== slug).slice(0, 4);

  return (
    <>
      <SEOHead
        title={`${trip.title}: A 3-Day Itinerary | Come See Arizona`}
        description={trip.lead}
        canonical={url}
        image={photoSrc(trip.hero)}
        imageAlt={trip.title}
        schema={buildItinerarySchema({
          name: trip.title,
          description: trip.lead,
          url,
          image: photoSrc(trip.hero),
          days: trip.days.map((day, i) => ({ dayNumber: i + 1, title: day.title, description: day.body })),
        })}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Itineraries', url: '/itineraries' },
          { name: trip.name, url },
        ]}
      />

      <div className="explore-hero hero-tall hero-bright">
        <div className="explore-hero-bg">
          <Photo src={photoSrc(trip.hero, 1920)} alt={trip.title} className="card-img" credit priority sizes="(max-width: 900px) 200vw, 100vw" />
        </div>
        <div className="explore-hero-overlay" />
        <div className="explore-hero-content">
          <div className="breadcrumb-hero">
            <Link to="/">Home</Link> &nbsp;&gt;&nbsp; <Link to="/itineraries">Itineraries</Link> &nbsp;&gt;&nbsp; {trip.name}
          </div>
          <h1 className="trip-title">{trip.title}</h1>
          <p className="hero-subtitle">{trip.tagline}</p>
        </div>
      </div>

      <div className="explore-container guide-open">
        <div>
          <AnswerBlock answer={trip.lead} />
          <nav className="page-menu" aria-label="On this page">
            {trip.days.map((day, i) => <a href={`#day-${i + 1}`} key={day.title}>Day {i + 1}: {day.title}</a>)}
          </nav>
        </div>
        <dl className="trip-facts">
          {trip.facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {trip.days.map((day, i) => (
        <section className="trip-day" id={`day-${i + 1}`} key={day.title}>
          <div className={'feature ' + (!day.photo ? 'feature-wide feature-plain' : i % 2 === 1 ? 'feature-right' : 'feature-left')}>
            {day.photo && (
              <div className="feature-photos">
                <div className="feature-photo">
                  <Photo src={photoSrc(day.photo, 1920)} credit sizes="(max-width: 900px) 100vw, 55vw" />
                </div>
              </div>
            )}
            <div className="feature-text">
              <h2>Day {i + 1}: {day.title}</h2>
              <div className="feature-body">
                <p>{day.body}</p>
              </div>
              <dl className="feature-facts">
                <div>
                  <dt>The drive</dt>
                  <dd>{day.drive}</dd>
                </div>
              </dl>
            </div>
          </div>
          <div className="explore-container">
            <ol className={'trip-stops trip-stops-' + day.stops.length}>
              {day.stops.map((stop) => (
                <li key={stop.name}>
                  <p className="trip-time">{stop.time}</p>
                  <h3>{stop.name}</h3>
                  <p className="entry-text">{stop.text}</p>
                  <a className="outing-directions" href={directionsUrl(stop.destination)} target="_blank" rel="noopener noreferrer" aria-label={'Directions to ' + stop.name + ' in Google Maps'}>
                    Directions
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ))}

      <section className="explore-section alt-bg">
        <div className="explore-container">
          <div className="explore-faq-section">
            <h2 className="explore-faq-title">Before you go</h2>
            <div className="before-you-go">
              {trip.notes.map((note) => <p key={note}>{note}</p>)}
              <p className="story-sources">Checked in December 2026. Hours, closures and drive times change, so confirm before you leave. Directions open in Google Maps.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="explore-section">
        <div className="explore-container">
          <h2 className="feature-heading">More three-day trips</h2>
          <div className="guide-grid guide-grid-even">
            {others.map((other) => (
              <Link to={`/itineraries/${other}`} className="guide-card" key={other}>
                <Photo src={photoSrc(ITINERARIES[other].hero)} alt={ITINERARIES[other].title} sizes="(max-width: 700px) 100vw, 25vw" />
                <h3>{ITINERARIES[other].title}</h3>
                <p>{ITINERARIES[other].tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
