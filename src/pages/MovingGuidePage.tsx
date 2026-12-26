import { Link } from 'react-router-dom';
import SEOHead from '../components/seo/SEOHead';
import Photo from '../components/Photo';
import ClosingBand from '../components/ClosingBand';
import { PlaceHero, PlaceOpen, Band } from '../components/PlaceParts';
import GuideTableView from '../components/GuideTableView';
import { photoSrc } from '../data/photos';
import { CHAPTERS, COMMON_ERRORS, DATES_AHEAD } from '../data/movingGuide';
import { CHECKED } from '../data/movingFacts';
import { siteConfig } from '../data/siteConfig';

const CRUMBS = [{ name: 'Home', url: '/' }, { name: 'Moving to Arizona', url: '/moving-to-arizona' }];
const DESCRIPTION = 'A sourced guide to moving to Phoenix, Pinal County or Tucson: 22 towns compared, cost calculators, home buying, schools, licenses, heat and water, and a dated moving plan.';

export default function MovingGuidePage() {
  return (
    <>
      <SEOHead
        title="Moving to Arizona: A Complete, Sourced Guide | Come See Arizona"
        description={DESCRIPTION}
        canonical="/moving-to-arizona"
        image={photoSrc('camelback')}
        imageAlt="Camelback Mountain, Phoenix"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Moving to Arizona',
          description: DESCRIPTION,
          url: siteConfig.siteUrl + '/moving-to-arizona',
          dateModified: '2026-12-26',
          publisher: { '@type': 'Organization', name: siteConfig.brokerageName, url: siteConfig.siteUrl },
          hasPart: CHAPTERS.map((chapter) => ({ '@type': 'Article', headline: chapter.title, url: siteConfig.siteUrl + '/moving-to-arizona/' + chapter.slug })),
        }}
        breadcrumbs={CRUMBS}
      />

      <PlaceHero image={photoSrc('camelback', 1920)} alt="Camelback Mountain, Phoenix" crumbs={CRUMBS} title="Moving to Arizona" tagline="Phoenix, Pinal County and Tucson, for people who are thinking about living here" />

      <PlaceOpen
        lead="Moving to another state means making a few very large decisions with less information than you would like. This guide is our attempt to fix that for one part of Arizona. It compares the towns, shows what a year here costs, takes you through buying a house and tells you what has to be done by when, and it says plainly where the heat and the water ought to give you pause."
        facts={[
          ['Towns compared', '22'],
          ['Calculators and planners', '5'],
          ['Facts last checked', CHECKED],
        ]}
      >
        <nav className="page-menu" aria-label="On this page">
          <a href="#chapters">The six chapters</a>
          <a href="#errors">What other guides get wrong</a>
          <a href="#ahead">Dates to watch</a>
          <a href="#sources">How we checked</a>
        </nav>
      </PlaceOpen>

      <Band id="chapters" title="The six chapters" tint>
        <div className="guide-grid guide-grid-three guide-grid-even">
          {CHAPTERS.map((chapter) => (
            <Link to={'/moving-to-arizona/' + chapter.slug} className="guide-card" key={chapter.slug}>
              <Photo src={photoSrc(chapter.photo)} sizes="(max-width: 700px) 100vw, 33vw" />
              <h3>{chapter.title}</h3>
              <p>{chapter.card}</p>
            </Link>
          ))}
        </div>
        <p className="place-more"><Link to="/moving-to-arizona/your-first-year#plan">Go straight to the moving planner</Link></p>
      </Band>

      <Band id="errors" title="What other guides get wrong">
        <div className="move-intro">
          <p>Before writing this we read 25 guides to moving here, from movers, brokerages, listing sites and public agencies, and checked their claims against the law and the official figures. These are the mistakes that would cost you the most.</p>
        </div>
        <dl className="move-errors">
          {COMMON_ERRORS.map(({ claim, answer, link }) => (
            <div key={claim}>
              <dt>{claim}</dt>
              <dd>
                <p>{answer}</p>
                <Link to={link[1]}>{link[0]}</Link>
              </dd>
            </div>
          ))}
        </dl>
      </Band>

      <Band id="ahead" title="Dates to watch in 2027" tint>
        <GuideTableView table={DATES_AHEAD} />
      </Band>

      <Band id="sources" title="How we checked">
        <div className="city-prose">
          <p>Every section of every chapter ends with its sources, so you can read the statute or the rate table yourself. Wherever we could, we used the original: state law, the Department of Revenue, the Census Bureau, the National Weather Service and the counties. A few state websites would not open for our research tools, and for those facts we relied on published extracts or news reports. Check a deadline or a fee with the agency before you spend money on it.</p>
          <p>We should also say who we are. Incyte Realty is a real estate brokerage, and we would like to help you buy a house, so you should know that we have an interest in your coming. We have tried to write the guide we would want a relative to read. If you find something out of date, <Link to="/contact">please tell us</Link>.</p>
        </div>
      </Band>

      <ClosingBand title="Tell us what you are weighing up" ask="Where you are coming from, what brings you here and when are enough to start with, and there is no charge for the conversation." />
    </>
  );
}