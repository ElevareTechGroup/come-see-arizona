import Photo from './Photo';
import { photoSrc } from '../data/photos';
import { directionsUrl } from '../data/cityThings';
import type { ThingToDo } from '../data/cityThings';
import type { GuideStory } from '../data/guideStories';

/** place is the town or area, left out on a page about one town */
type Outing = ThingToDo & { place?: string };

function Directions({ thing }: { thing: Outing }) {
  return (
    <a className="outing-directions" href={directionsUrl(thing.destination)} target="_blank" rel="noopener noreferrer" aria-label={'Directions to ' + thing.name + ' in Google Maps'}>
      Directions
    </a>
  );
}

function Entry({ thing, photo }: { thing: Outing; photo?: string }) {
  return (
    <li>
      {photo && (
        <div className="entry-photo">
          <Photo src={photo} credit sizes="(max-width: 700px) 100vw, 40vw" />
        </div>
      )}
      <h3>{thing.name}</h3>
      {thing.place && <p className="entry-place">{thing.place}</p>}
      <p className="entry-text">{thing.detail}</p>
      {thing.tip && <p className="entry-tip">{thing.tip}</p>}
      <Directions thing={thing} />
    </li>
  );
}

interface GuideSectionProps {
  id: string;
  heading: string;
  items: Outing[];
  story: GuideStory;
  flip: boolean;
}

/** One part of a statewide guide: a lead story, places with pictures, then the rest. */
export default function GuideSection({ id, heading, items, story, flip }: GuideSectionProps) {
  const lead = items.find((item) => story.features[item.name]);
  const feature = lead && story.features[lead.name];
  const pictured = items.filter((item) => item !== lead && story.cards[item.name]);
  const others = items.filter((item) => item !== lead && !story.cards[item.name]);

  return (
    <section className="guide-section" id={id}>
      <div className="explore-container">
        <h2 className="feature-heading">{heading}</h2>
      </div>

      {lead && feature && (
        <div className={'feature ' + (!feature.photo ? 'feature-wide feature-plain' : flip ? 'feature-right' : 'feature-left')}>
          {feature.photo && (
            <div className="feature-photos">
              <div className="feature-photo">
                <Photo src={photoSrc(feature.photo, 1920)} credit sizes="(max-width: 900px) 100vw, 55vw" />
              </div>
            </div>
          )}
          <div className="feature-text">
            <h3>{lead.name}</h3>
            <div className="feature-body">
              {feature.body.map((text) => <p key={text}>{text}</p>)}
            </div>
            <dl className="feature-facts">
              {lead.place && (
                <div>
                  <dt>{/hour/.test(lead.place) ? 'From Phoenix' : 'Where'}</dt>
                  <dd>{lead.place}</dd>
                </div>
              )}
              {lead.tip && (
                <div>
                  <dt>Before you go</dt>
                  <dd>{lead.tip}</dd>
                </div>
              )}
            </dl>
            <div className="feature-links">
              <Directions thing={lead} />
            </div>
          </div>
        </div>
      )}

      <div className="explore-container">
        {pictured.length > 0 && (
          <ul className={'entries entries-pictured entries-' + pictured.length}>
            {pictured.map((thing) => <Entry thing={thing} photo={photoSrc(story.cards[thing.name])} key={thing.name} />)}
          </ul>
        )}
        {others.length > 0 && (
          <ul className={'entries' + (!lead && pictured.length === 0 && others.length === 3 ? ' entries-three' : '')}>
            {others.map((thing) => <Entry thing={thing} key={thing.name} />)}
          </ul>
        )}
      </div>
    </section>
  );
}