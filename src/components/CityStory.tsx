import { Link } from 'react-router-dom';
import Photo from './Photo';
import { photoSrc } from '../data/photos';
import type { CityStory as Story } from '../data/cityStories';

/** The local guide on a city page: areas in order along the road, a day out, and what buyers should know. */
export default function CityStory({ story }: { story: Story }) {
  return (
    <>
      <section className="explore-section alt-bg" id="areas">
        <div className="explore-container-narrow story-wide">
          <h2 className="explore-section-title">{story.areasTitle}</h2>
          <p className="explore-description">{story.areasIntro}</p>
          <ol className="mileposts">
            {story.areas.map(area => (
              <li key={area.name}>
                <span className="milepost">{area.marker}</span>
                <div>
                  <h3>{area.name}</h3>
                  <p>{area.text}</p>
                  {area.links && (
                    <p className="milepost-links">
                      {area.links.map(link => <Link key={link.href} to={link.href}>{link.label}</Link>)}
                    </p>
                  )}
                  {area.photo && (
                    <div className="milepost-photo">
                      <Photo src={photoSrc(area.photo, 1280)} credit sizes="(max-width: 900px) 100vw, 660px" />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <p className="story-note">{story.areasNote}</p>
        </div>
      </section>

      <section className="explore-section" id="one-day">
        <div className="explore-container-narrow story-wide">
          <h2 className="explore-section-title">{story.dayTitle}</h2>
          <p className="explore-description">{story.dayIntro}</p>
          <ol className="day-plan">
            {story.day.map(stop => (
              <li key={stop.when}>
                <span className="day-when">{stop.when}</span>
                <div>
                  <h3>{stop.title}</h3>
                  <p>{stop.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="explore-section alt-bg" id="before-you-buy">
        <div className="explore-container-narrow story-wide">
          <h2 className="explore-section-title">{story.buyingTitle}</h2>
          <div className="buyer-notes">
            {story.buying.map(item => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <p className="story-sources">
            Checked in December 2026. Rules and hours change, so confirm before you rely on them. Sources:{' '}
            {story.sources.map((source, i) => (
              <span key={source.href}>{i > 0 && ', '}<a href={source.href}>{source.label}</a></span>
            ))}.
          </p>
        </div>
      </section>
    </>
  );
}
