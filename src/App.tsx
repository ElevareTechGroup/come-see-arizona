import { useSyncExternalStore } from 'react';
import { getCityMarket, formatPriceFull, formatReportMonth } from './data/marketData';
import { photoSrc, type PhotoKey } from './data/photos';
import { MANUAL_EVENTS, type EventItem } from './data/events';
import ElevationProfile from './components/ElevationProfile';
import Photo from './components/Photo';
import TripArchitect from './components/TripArchitect';
import './App.css';

interface Story { title: string; text: string; photo: PhotoKey; url: string }

const LEAD_STORY: Story = {
  title: 'Ancient civilizations of the Southwest',
  text: 'Montezuma Castle was built into a limestone cliff about 700 years ago. Here is where to see it, along with Tuzigoot, Casa Grande and Canyon de Chelly.',
  photo: 'montezuma',
  url: '/articles/ancient-civilizations-southwest',
};

const STORIES: Story[] = [
  { title: 'Route 66 through Arizona', text: 'Two days from Holbrook to Oatman, with 158 miles of the old road still in one piece.', photo: 'route66', url: '/articles/route-66-through-arizona' },
  { title: 'A sensible guide to hiking in Arizona', text: 'When to go, what to carry, and four good trails to start with.', photo: 'southkaibab', url: '/articles/arizona-best-hiking-trails' },
  { title: 'Desert resorts and spas', text: 'How the Biltmore, Royal Palms, L’Auberge and Miraval differ, and what is being rebuilt.', photo: 'phoenician', url: '/articles/best-desert-resorts-spas' },
  { title: 'Native Arizona', text: 'The Heard Museum, the Hopi mesas and the Navajo Nation.', photo: 'heard', url: '/articles/celebrate-arizonas-rich-heritage' },
];

const MORE_STORIES = [
  { title: 'Rooftop bars around Phoenix', url: '/articles/phoenix-best-rooftop-bars' },
  { title: 'An evening in Scottsdale’s galleries', url: '/articles/scottsdale-art-district-guide' },
];

const ITINERARIES: Story[] = [
  { title: 'Red rock and canyons', text: 'Sedona, the Grand Canyon and Monument Valley in one loop.', photo: 'mather', url: '/itineraries/natural-wonders' },
  { title: 'Old West', text: 'Tombstone, Bisbee and the Chiricahua Mountains.', photo: 'tombstone', url: '/itineraries/old-west-history' },
  { title: 'Art and history', text: 'The Heard Museum, Taliesin West and San Xavier.', photo: 'taliesin', url: '/itineraries/arts-and-culture' },
  { title: 'Food', text: 'A day in Phoenix, an olive mill and two days in Tucson.', photo: 'bianco', url: '/itineraries/arizona-dining' },
  { title: 'Golf', text: 'Four public courses in and around Scottsdale.', photo: 'mccormick', url: '/itineraries/golf-paradise' },
  { title: 'Family trip', text: 'Oryx, a miniature railroad and a cliff dwelling.', photo: 'zoo', url: '/itineraries/family-fun' },
];

const PLACES: Array<{ name: string; photo: PhotoKey; url: string }> = [
  { name: 'Bisbee', photo: 'bisbee', url: '/articles/bisbee-artistic-colony' },
  { name: 'Sedona', photo: 'bellrock', url: '/articles/sedona-red-rocks' },
  { name: 'Tucson', photo: 'tucson', url: '/explore/city/tucson' },
  { name: 'Downtown Phoenix', photo: 'phoenix', url: '/explore/neighborhood/downtown-phoenix' },
  { name: 'Prescott', photo: 'prescott', url: '/articles/prescott-old-west' },
  { name: 'Old Town Scottsdale', photo: 'oldtown', url: '/explore/neighborhood/old-town-scottsdale' },
  { name: 'Flagstaff', photo: 'flagstaff', url: '/articles/flagstaff-mountain-town' },
];

const PRICE_CITIES = ['Scottsdale', 'Gilbert', 'Phoenix', 'Mesa', 'Tucson', 'Buckeye'];

function upcomingFrom(isoDate: string): EventItem[] {
  return MANUAL_EVENTS
    .filter(ev => (ev.endDate ?? ev.startDate) >= isoDate)
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
    .slice(0, 6);
}

/** Today in Arizona, as YYYY-MM-DD. */
const arizonaToday = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Phoenix' });

const neverChanges = () => () => {};

function formatDates(ev: EventItem): string {
  const fmt = (iso: string) =>
    new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  return ev.endDate && ev.endDate !== ev.startDate ? `${fmt(ev.startDate)} to ${fmt(ev.endDate)}` : fmt(ev.startDate);
}

/** "-1.3%" becomes "1.3% lower than a year ago" */
function yearChange(change?: string | null): string | null {
  const match = /^([+-])(\d+(?:\.\d+)?%)$/.exec(change ?? '');
  return match ? `${match[2]} ${match[1] === '-' ? 'lower' : 'higher'} than a year ago` : null;
}

function App() {
  // Hydration uses the build date so server and browser markup match, then
  // React switches to today's date and drops anything that has finished.
  const today = useSyncExternalStore(neverChanges, arizonaToday, () => __BUILD_DATE__);
  const events = upcomingFrom(today);

  const prices = PRICE_CITIES.flatMap(name => {
    const slug = name.toLowerCase();
    const market = getCityMarket(slug);
    return market?.medianHomePrice ? [{ slug, name, price: market.medianHomePrice, change: yearChange(market.yearOverYearChange), asOf: market.asOf }] : [];
  }).sort((a, b) => b.price - a.price);

  return (
    <div className="home">
      <section className="home-hero">
        <Photo src={photoSrc('hopi', 1920)} className="home-hero-img" credit priority sizes="(max-width: 900px) 250vw, 100vw" />
        <div className="home-hero-text">
          <h1>Come see Arizona</h1>
          <p>Where to go, when to go and what it is like to live here.</p>
          <div className="home-hero-actions">
            <a className="btn-sun" href="#trip-architect">Plan a trip</a>
            <a className="btn-plain" href="/things-to-do">Things to do</a>
          </div>
        </div>
      </section>

      <section className="home-elevation">
        <div className="home-intro wrap">
          <h2>It is a long way up from Yuma</h2>
          <p>
            Arizona climbs from 141 feet on the Colorado River to 12,633 feet on Humphreys Peak. You can
            leave saguaros after breakfast and be under ponderosa pines by lunch. Pick a stop to see it.
          </p>
        </div>
        <ElevationProfile />
      </section>

      <section className="home-planner">
        <div className="wrap"><TripArchitect /></div>
      </section>

      <section className="home-events wrap">
        <div className="home-events-head">
          <h2>Coming up</h2>
          <p>Check with the organizer before you travel. Dates and times can change.</p>
          <a className="text-link" href="/events">See all events</a>
        </div>
        {events.length > 0 ? (
          <ol className="event-list">
            {events.map(ev => (
              <li key={ev.id}>
                <time dateTime={ev.startDate}>{formatDates(ev)}</time>
                <div>
                  <h3><a href={ev.sourceUrl ?? '/events'}>{ev.title}</a></h3>
                  <p>{ev.venueName}, {ev.venueCity}</p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p>We are updating the calendar. The events page lists the festivals that return every year.</p>
        )}
      </section>

      <section className="home-stories wrap">
        <a className="lead-story" href={LEAD_STORY.url}>
          <Photo src={photoSrc(LEAD_STORY.photo)} sizes="(max-width: 900px) 100vw, 720px" />
          <h2>{LEAD_STORY.title}</h2>
          <p>{LEAD_STORY.text}</p>
        </a>
        <div className="story-list">
          {STORIES.map(story => (
            <a key={story.url} href={story.url}>
              <Photo src={photoSrc(story.photo, 500)} sizes="160px" />
              <div>
                <h3>{story.title}</h3>
                <p>{story.text}</p>
              </div>
            </a>
          ))}
          <p className="story-more">
            Also: {MORE_STORIES.map((s, i) => (
              <span key={s.url}>{i > 0 && ' and '}<a className="text-link" href={s.url}>{s.title}</a></span>
            ))}
          </p>
        </div>
      </section>

      <section className="home-places">
        <div className="wrap">
          <h2>Towns worth the drive</h2>
          <div className="place-mosaic">
            {PLACES.map(place => (
              <a key={place.url} href={place.url}>
                <Photo src={photoSrc(place.photo)} sizes="(max-width: 700px) 100vw, 50vw" />
                <h3>{place.name}</h3>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="home-itineraries wrap">
        <div className="home-intro">
          <h2>Three days, already planned</h2>
          <p>Six routes with every stop worked out. Follow one as it is or take the parts you like.</p>
        </div>
        <div className="itinerary-index">
          {ITINERARIES.map(trip => (
            <a key={trip.url} href={trip.url}>
              <Photo src={photoSrc(trip.photo, 500)} sizes="(max-width: 700px) 40vw, 300px" />
              <div>
                <h3>{trip.title}</h3>
                <p>{trip.text}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="home-living">
        <div className="home-living-scene">
          <div className="home-living-text">
            <h2>And then you go home to this</h2>
            <p>
              A courtyard gate, a fountain and your own saguaro by the front wall. Plenty of people come to
              Arizona for a week and catch themselves looking at homes on the drive back to the airport.
            </p>
            <div className="home-living-links">
              <a className="btn-sun" href="/moving-to-arizona">Read the moving guide</a>
              <a className="btn-plain" href="/explore">Compare communities</a>
            </div>
          </div>
          <div className="home-living-photo">
            <Photo src={photoSrc('deserthills')} credit sizes="(max-width: 900px) 100vw, 54vw" />
          </div>
        </div>
        <div className="home-prices wrap">
          <div className="home-prices-head">
            <h3>What homes sell for</h3>
            <p>
              Approximate median sale price for all types of home
              {prices[0]?.asOf ? ` over the three months to ${formatReportMonth(prices[0].asOf)}` : ''}, from Redfin.
            </p>
            <a className="text-link" href="/housing-market">Read the housing report</a>
          </div>
          <ul>
            {prices.map(row => (
              <li key={row.slug}>
                <a href={`/housing-market/${row.slug}`}>
                  <span className="home-price-town">{row.name}</span>
                  <span className="home-price-figure">{formatPriceFull(row.price)}</span>
                  {row.change && <span className="home-price-change">{row.change}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export default App;