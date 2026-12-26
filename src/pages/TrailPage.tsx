import { useParams, Link } from 'react-router-dom';
import Photo from '../components/Photo';
import AnswerBlock from '../components/AnswerBlock';
import ClosingBand from '../components/ClosingBand';
import NotFound from './NotFound';
import SEOHead from '../components/seo/SEOHead';
import { directionsUrl } from '../data/cityThings';
import { ALL_TRAILS, checkedOn, getMergedTrail } from '../data/trailConditions';
import { getTrailImage } from '../data/trailPhotos';

const STATUS_TEXT = {
  open: 'Open',
  closed: 'Closed',
  restricted: 'Check before you go',
};

export default function TrailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const trail = getMergedTrail(slug);
  if (!trail) return <NotFound />;

  const url = `/trails/${trail.slug}`;
  const image = getTrailImage(trail.slug, trail.region);
  const { condition } = trail;
  const nearby = trail.nearbyTrailSlugs.flatMap((other) => ALL_TRAILS.find((t) => t.slug === other) ?? []);

  const facts: [string, string][] = [
    ['Distance', trail.distance],
    ['Climb', trail.elevationGain],
    ['Difficulty', trail.difficulty],
    ['Time', trail.estimatedTime],
    ['Best months', trail.bestSeason],
    ['Dogs', trail.dogFriendly ? 'Allowed on a leash' : 'Not allowed'],
    ['Cost', trail.fee],
  ];
  if (trail.dogNote && !trail.dogFriendly) facts[5][1] = 'See the note below';

  return (
    <>
      <SEOHead
        title={`${trail.name}: Distance, Parking and Conditions | Come See Arizona`}
        description={trail.lead}
        canonical={url}
        image={image}
        imageAlt={trail.name}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'TouristAttraction',
          name: trail.name,
          description: trail.lead,
          url: `https://comeseearizona.com${url}`,
          address: trail.trailheadAddress,
          isAccessibleForFree: trail.fee === 'Free',
        }}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Hiking Trails', url: '/trails' },
          { name: trail.name, url },
        ]}
      />

      <article>
        <div className="explore-hero hero-tall hero-bright">
          <div className="explore-hero-bg">
            <Photo src={image} alt={trail.name} className="card-img" credit priority sizes="(max-width: 900px) 200vw, 100vw" />
          </div>
          <div className="explore-hero-overlay" />
          <div className="explore-hero-content">
            <div className="breadcrumb-hero">
              <Link to="/">Home</Link> &nbsp;&gt;&nbsp; <Link to="/trails">Hiking Trails</Link> &nbsp;&gt;&nbsp; {trail.region}
            </div>
            <h1 className="trip-title">{trail.name}</h1>
          </div>
        </div>

        <div className="explore-container guide-open">
          <div>
            {condition && (
              <p className={'trail-status trail-status-' + condition.status}>
                <strong>{STATUS_TEXT[condition.status]}</strong>{' '}
                {condition.status !== 'open' && trail.alert ? trail.alert + ' ' : ''}
                <span>Last checked {checkedOn(condition.lastChecked)}.</span>
              </p>
            )}
            <AnswerBlock answer={trail.lead} />
            <a className="outing-directions" href={directionsUrl(trail.trailheadAddress)} target="_blank" rel="noopener noreferrer" aria-label={'Directions to ' + trail.name + ' in Google Maps'}>
              Directions to the trailhead
            </a>
            <p className="trail-address">{trail.trailheadAddress}</p>
          </div>
          <dl className="trip-facts trail-facts">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <section className="feature feature-wide feature-plain">
          <div className="feature-text">
            <h2>What the walk is like</h2>
            <div className="feature-body">
              {trail.body.map((text) => <p key={text}>{text}</p>)}
            </div>
          </div>
        </section>

        <section className="explore-section">
          <div className="explore-container">
            <div className="explore-faq-section">
              <h2 className="explore-faq-title">Before you go</h2>
              <div className="before-you-go">
                {trail.dogNote && <p>{trail.dogNote}</p>}
                {trail.tips.map((tip) => <p key={tip}>{tip}</p>)}
                <p className="story-sources">
                  Distances and rules were checked in December 2026, and sources differ slightly on some lengths. For heat, storms and what to carry, read the <Link to="/articles/arizona-best-hiking-trails#heat-water-and-storms">Arizona hiking guide</Link>.
                </p>
              </div>
            </div>
          </div>
        </section>
      </article>

      <section className="explore-section alt-bg">
        <div className="explore-container">
          <h2 className="feature-heading">Other trails nearby</h2>
          <div className="guide-grid guide-grid-even">
            {nearby.map((other) => (
              <Link to={`/trails/${other.slug}`} className="guide-card" key={other.slug}>
                <Photo src={getTrailImage(other.slug, other.region)} alt={other.name} sizes="(max-width: 700px) 100vw, 25vw" />
                <h3>{other.name}</h3>
                <p>{other.distance}. {other.difficulty}.</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
