import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { photoSrc } from '../data/photos';
import type { EventItem } from '../data/events';
import { lastUpdated, MANUAL_EVENTS } from '../data/events';
import { getEvents } from '../utils/eventsFetcher';
import SEOHead from '../components/seo/SEOHead';
import AnswerBlock from '../components/AnswerBlock';
import ClosingBand from '../components/ClosingBand';
import { PlaceHero } from '../components/PlaceParts';

const CRUMBS = [{ name: 'Home', url: '/' }, { name: 'Events', url: '/events' }];

const noon = (isoDate: string) => new Date(isoDate + 'T12:00:00Z');
const formatDate = (isoDate: string) => noon(isoDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const formatWeekday = (isoDate: string) => noon(isoDate).toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
const formatMonth = (yearMonth: string) => noon(yearMonth + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });

/** The listings come from many sources; put their hours in one style. */
function tidyTime(time: string): string {
  if (/^(time )?tb[ad]$/i.test(time.trim())) return 'Time to be announced';
  return time.replace(/ MST/g, '').replace(/ - /g, ' to ').replace(/(\d(?: ?[ap]m)?)-(\d+(?::\d+)? ?[ap]m)/gi, '$1 to $2').replace(/&/g, 'and').replace(/:00/g, '');
}

const tidyTitle = (title: string) => title.replace(/ - /g, ': ');

function eventSchema(event: EventItem) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    startDate: event.startDate,
    ...(event.endDate ? { endDate: event.endDate } : {}),
    description: event.description,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: {
      '@type': 'Place',
      name: event.venueName,
      address: { '@type': 'PostalAddress', streetAddress: event.venueAddress, addressLocality: event.venueCity, addressRegion: 'AZ', addressCountry: 'US' },
    },
  };
}

/** Events listed under a month before the button; the rest stay in the page, hidden. */
const OPEN_COUNT = 12;

const byDate = (a: EventItem, b: EventItem) => a.startDate.localeCompare(b.startDate);
const FIRST_LIST = [...MANUAL_EVENTS].sort(byDate);

export default function EventsPage() {
  // The first render has to match the prerendered page, so past events are dropped afterwards.
  const [events, setEvents] = useState<EventItem[]>(FIRST_LIST);
  const [category, setCategory] = useState('Everything');
  const [city, setCity] = useState('Anywhere');
  const [opened, setOpened] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    getEvents().then((result) => {
      if (cancelled) return;
      const now = new Date();
      const today = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
      const current = (result.length > 0 ? result : MANUAL_EVENTS).filter((event) => (event.endDate ?? event.startDate) >= today);
      setEvents(current.sort(byDate));
    });
    return () => { cancelled = true; };
  }, []);

  const categories = ['Everything', ...new Set(events.map((event) => event.category))];
  const cities = [...new Set(events.map((event) => event.venueCity))].sort();
  const shown = events.filter((event) => (category === 'Everything' || event.category === category) && (city === 'Anywhere' || event.venueCity === city));
  const months = [...new Set(shown.map((event) => event.startDate.slice(0, 7)))];

  return (
    <>
      <SEOHead
        title="Arizona Events Calendar: Concerts, Sports and Festivals | Come See Arizona"
        description="Upcoming events in Phoenix, Scottsdale, Tucson, Sedona and the rest of Arizona by month, with dates, times, venues and a link to each organizer."
        canonical="/events"
        schema={FIRST_LIST.slice(0, 30).map(eventSchema)}
        breadcrumbs={CRUMBS}
      />

      <PlaceHero image={photoSrc('chasefield', 1920)} alt="Chase Field, Phoenix" crumbs={CRUMBS} title="What is on in Arizona" tagline="Concerts, games, festivals and markets, month by month" />

      <div className="explore-container guide-open">
        <div>
          <AnswerBlock answer="The calendar is fullest from January to March, when the car auctions, the Phoenix Open, the Tucson gem shows and spring training baseball follow one another in the space of ten weeks. Hotels fill and prices climb with them. Summer moves indoors or up the hill to Flagstaff and Prescott, and the outdoor festivals come back in October." />
          <p className="place-aside">For the best things to do at any time of year, events or not, see the <Link to="/things-to-do">month by month planner</Link>.</p>
        </div>
        <div className="trail-filter">
          <p id="event-type">What kind of thing?</p>
          <div role="group" aria-labelledby="event-type">
            {categories.map((option) => (
              <button type="button" key={option} aria-pressed={category === option} onClick={() => setCategory(option)}>{option}</button>
            ))}
          </div>
          <label className="event-city">
            Where?
            <select value={city} onChange={(event) => setCity(event.target.value)}>
              <option>Anywhere</option>
              {cities.map((name) => <option key={name}>{name}</option>)}
            </select>
          </label>
          <p className="trail-count" aria-live="polite">{shown.length} {shown.length === 1 ? 'event' : 'events'}</p>
        </div>
      </div>

      <div className="explore-container event-months">
        {shown.length === 0 && <p className="event-none">Nothing on the calendar matches that at the moment. Try another town or another kind of event.</p>}
        {months.length > 1 && (
          <nav className="page-menu" aria-label="Months">
            {months.map((month) => <a href={'#' + month} key={month}>{formatMonth(month)}</a>)}
          </nav>
        )}
        {months.map((month) => {
          const listed = shown.filter((event) => event.startDate.startsWith(month));
          const closed = listed.length > OPEN_COUNT + 2 && !opened.includes(month);
          return (
          <section id={month} key={month}>
            <h2>{formatMonth(month)}</h2>
            <ol className="event-rows">
              {listed.map((event, i) => (
                <li key={event.id} hidden={closed && i >= OPEN_COUNT}>
                  <div className="event-when">
                    <time dateTime={event.startDate}>
                      {formatDate(event.startDate)}
                      {event.endDate && event.endDate !== event.startDate && <> to {formatDate(event.endDate)}</>}
                    </time>
                    {(!event.endDate || event.endDate === event.startDate) && <span>{formatWeekday(event.startDate)}</span>}
                  </div>
                  <div>
                    <h3>{event.sourceUrl ? <a href={event.sourceUrl} target="_blank" rel="noopener noreferrer">{tidyTitle(event.title)}</a> : tidyTitle(event.title)}</h3>
                    <p className="event-where">{event.venueName}, {event.venueCity}</p>
                    <p className="event-where">{tidyTime(event.time)}</p>
                  </div>
                  <p className="event-about">{event.description}</p>
                </li>
              ))}
            </ol>
            {closed && (
              <button type="button" className="event-more" onClick={() => setOpened([...opened, month])}>
                Show all {listed.length} events in {formatMonth(month)}
              </button>
            )}
          </section>
          );
        })}
        <p className="story-sources">Calendar updated {noon(lastUpdated).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}. Each title links to the organizer or the venue. Dates and times do change, so check there before you buy a ticket or set out.</p>
      </div>

      <ClosingBand />
    </>
  );
}