import { useState } from 'react';
import { Link } from 'react-router-dom';
import Photo from '../components/Photo';
import AnswerBlock from '../components/AnswerBlock';
import ClosingBand from '../components/ClosingBand';
import SEOHead from '../components/seo/SEOHead';
import { photoSrc, type PhotoKey } from '../data/photos';
import { ALL_TRAILS, checkedOn, getTrailConditionsLastUpdated, getTrailStatus } from '../data/trailConditions';
import type { Trail } from '../data/trails';

type Level = 'Any level' | 'Easy' | 'Moderate' | 'Hard';

const LEVELS: Level[] = ['Any level', 'Easy', 'Moderate', 'Hard'];

const REGIONS: { region: Trail['region']; heading: string; photo: PhotoKey; body: string[] }[] = [
  {
    region: 'Phoenix Metro',
    heading: 'Phoenix and the Valley',
    photo: 'piestewa',
    body: [
      'Few big cities have mountains in the middle of them. In Phoenix you can climb one before breakfast and be at a desk by nine, and a great many people do. Camelback and Piestewa Peak are the famous ones, and both are harder than they look from the street.',
      'For space and quiet, go to the edges. The McDowell Sonoran Preserve in Scottsdale has more than 200 miles of trail, the Superstitions rise beyond Apache Junction, and the county parks at Usery and the White Tanks are seldom full except on weekend mornings in spring.',
    ],
  },
  {
    region: 'Sedona',
    heading: 'Sedona',
    photo: 'cathedral',
    body: [
      'The trails here are short, and you reach the good part almost at once. That is also the trouble with them. On a spring weekend the parking lots are full by eight, so take the free shuttle on the days it runs, or go in the middle of the week.',
      'Red sandstone gives a surprisingly good grip when it is dry and none at all when it is wet. If you only have one morning, walk around Courthouse Butte. If you have a second, choose Boynton Canyon for shade or Cathedral Rock for the climb.',
    ],
  },
  {
    region: 'Tucson',
    heading: 'Tucson',
    photo: 'saguarosunset',
    body: [
      'Tucson has mountains on four sides and the finest saguaros in the country on two of them. Saguaro National Park is split into halves with the city in between, and a single ticket covers both for a week.',
      'The Santa Catalinas, on the north side, are bigger and steeper, with pools and waterfalls hidden in the canyons during the wet months. Dogs are banned from much of that range to protect bighorn sheep, so check before you bring one.',
    ],
  },
  {
    region: 'Flagstaff',
    heading: 'Flagstaff and the high country',
    photo: 'humphreys',
    body: [
      'In July, when Phoenix is at its hottest, Flagstaff is usually in the low 80s and the trails are in the shade of pines and aspens. Summer is the season up here. By November there is snow, and several of these places close until spring.',
      'The town is at almost 7,000 feet, and Humphreys Peak is more than a mile higher still. Give yourself a night to get used to it. In July and August the storms come nearly every afternoon, so finish early.',
    ],
  },
  {
    region: 'Grand Canyon',
    heading: 'Grand Canyon',
    photo: 'brightangel',
    body: [
      'Everything is reversed here. You go down while you are fresh and climb out when you are tired, usually in the heat. Rangers suggest allowing twice as long for the way up, and their rescue teams are busy all summer with people who did not.',
      'You do not need to go far. The first mile below the rim changes the canyon from a view into a place, and the walk to Ooh Aah Point is enough for most visitors. In winter the upper trails are icy, and strap-on spikes are well worth buying.',
    ],
  },
];

const regionId = (region: string) => region.toLowerCase().replace(/ /g, '-');

const matchesLevel = (trail: Trail, level: Level) => level === 'Any level' || trail.difficulty.includes(level);

export default function TrailsLandingPage() {
  const [level, setLevel] = useState<Level>('Any level');
  const [dogs, setDogs] = useState(false);

  const shown = ALL_TRAILS.filter((trail) => matchesLevel(trail, level) && (!dogs || trail.dogFriendly));

  return (
    <>
      <SEOHead
        title={`Arizona Hiking Trails: ${ALL_TRAILS.length} Walks and What Is Open | Come See Arizona`}
        description={`${ALL_TRAILS.length} Arizona trails around Phoenix, Sedona, Tucson, Flagstaff and the Grand Canyon, with distance, climb, dog rules, cost and current closures.`}
        canonical="/trails"
        image={photoSrc('weavers')}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Arizona Hiking Trails',
          url: 'https://comeseearizona.com/trails',
        }}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Hiking Trails', url: '/trails' },
        ]}
      />

      <div className="explore-hero hero-tall hero-bright">
        <div className="explore-hero-bg">
          <Photo src={photoSrc('weavers', 1920)} alt="Weavers Needle" className="card-img" credit priority sizes="(max-width: 900px) 200vw, 100vw" />
        </div>
        <div className="explore-hero-overlay" />
        <div className="explore-hero-content">
          <div className="breadcrumb-hero">
            <Link to="/">Home</Link> &nbsp;&gt;&nbsp; Hiking Trails
          </div>
          <h1 className="trip-title">Where to hike in Arizona</h1>
          <p className="hero-subtitle">{ALL_TRAILS.length} trails, from twenty-minute strolls to the highest point in the state</p>
        </div>
      </div>

      <div className="explore-container guide-open">
        <div>
          <AnswerBlock answer="Hike the desert between October and April and the mountains between June and October, and you will have good weather all year. Each trail below has its own page with the distance, the climb, the dog rules, the cost and directions to the trailhead. Closures are checked every day and marked in the list." />
          <nav className="page-menu" aria-label="Regions">
            {REGIONS.map(({ region, heading }) => <a href={'#' + regionId(region)} key={region}>{heading}</a>)}
          </nav>
        </div>
        <div className="trail-filter">
          <p id="trail-level">How hard a walk?</p>
          <div role="group" aria-labelledby="trail-level">
            {LEVELS.map((option) => (
              <button type="button" key={option} aria-pressed={level === option} onClick={() => setLevel(option)}>{option}</button>
            ))}
          </div>
          <label>
            <input type="checkbox" checked={dogs} onChange={(event) => setDogs(event.target.checked)} />
            Only trails that allow dogs
          </label>
          <p className="trail-count" aria-live="polite">
            {shown.length === ALL_TRAILS.length ? `Showing all ${shown.length} trails` : `Showing ${shown.length} of ${ALL_TRAILS.length} trails`}
          </p>
        </div>
      </div>

      {REGIONS.map(({ region, heading, photo, body }, i) => {
        const trails = shown.filter((trail) => trail.region === region);
        return (
          <section className="trail-region" id={regionId(region)} key={region}>
            <div className={'feature ' + (i % 2 === 1 ? 'feature-right' : 'feature-left')}>
              <div className="feature-photos">
                <div className="feature-photo">
                  <Photo src={photoSrc(photo, 1920)} credit sizes="(max-width: 900px) 100vw, 55vw" />
                </div>
              </div>
              <div className="feature-text">
                <h2>{heading}</h2>
                <div className="feature-body">
                  {body.map((text) => <p key={text}>{text}</p>)}
                </div>
              </div>
            </div>
            <div className="explore-container">
              {trails.length === 0 ? (
                <p className="trail-none">No trails here match those choices. Try another level.</p>
              ) : (
                <table className="trail-table">
                  <caption className="sr-only">Trails in {heading}</caption>
                  <thead>
                    <tr>
                      <th scope="col">Trail</th>
                      <th scope="col">Distance</th>
                      <th scope="col">Climb</th>
                      <th scope="col">Difficulty</th>
                      <th scope="col">Dogs</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trails.map((trail) => {
                      const status = getTrailStatus(trail.slug);
                      return (
                        <tr key={trail.slug}>
                          <th scope="row">
                            <Link to={`/trails/${trail.slug}`}>{trail.name}</Link>
                            {status === 'closed' && <span className="trail-flag trail-flag-closed">Closed</span>}
                            {status === 'restricted' && <span className="trail-flag">Check first</span>}
                          </th>
                          <td data-label="Distance">{trail.distance}</td>
                          <td data-label="Climb">{trail.elevationGain}</td>
                          <td data-label="Difficulty">{trail.difficulty}</td>
                          <td data-label="Dogs">{trail.dogFriendly ? 'Yes, on a leash' : 'No'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </section>
        );
      })}

      <section className="explore-section alt-bg">
        <div className="explore-container">
          <div className="explore-faq-section">
            <h2 className="explore-faq-title">Before you go</h2>
            <div className="before-you-go">
              <p>Start early, carry more water than you think you need, and turn around when half of it is gone. That advice covers most of what goes wrong on Arizona trails. The rest, including storms, altitude and snakes, is in our <Link to="/articles/arizona-best-hiking-trails">guide to hiking in Arizona</Link>.</p>
              <p className="story-sources">Closures were last checked on {checkedOn(getTrailConditionsLastUpdated())}. “Check first” means that part of the area is restricted, or that we could not confirm the trail is fully open.</p>
            </div>
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
