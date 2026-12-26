import { useRef, useState, useSyncExternalStore } from 'react';
import type { KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import Photo from './Photo';
import { photoSrc } from '../data/photos';
import { MONTH_GUIDE } from '../data/monthGuide';

const TOP = 125;
const BOTTOM = 25;
const GRID = [40, 60, 80, 100];
const at = (temp: number) => ((TOP - temp) / (TOP - BOTTOM)) * 100 + '%';

const noop = () => () => {};
const thisMonth = () => new Date().getMonth();
/** the prerendered page is the same for everyone, so it starts on March */
const prerendered = () => 2;

/** Average highs in the desert and the mountains, and where to go in the chosen month. */
export default function MonthPlanner() {
  const current = useSyncExternalStore(noop, thisMonth, prerendered);
  const [chosen, setChosen] = useState<number | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const selected = chosen ?? current;

  function onKeyDown(event: KeyboardEvent) {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (selected + step + 12) % 12;
    setChosen(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className="planner">
      <div className="explore-container">
        <div className="planner-head">
          <h2>When are you coming?</h2>
          <p>
            Phoenix and Flagstaff are two and a half hours apart by road, and about 25 degrees apart in every month of the year. Pick yours to see which end of Arizona to start in.
          </p>
        </div>

        <div className="planner-chart">
          <p className="planner-key">
            <span className="key-phoenix">Phoenix</span>
            <span className="key-flagstaff">Flagstaff</span>
            <span className="key-note">Average afternoon high, °F</span>
          </p>
          <div className="planner-plot">
            {GRID.map((temp) => <span className="planner-grid" style={{ top: at(temp) }} key={temp} aria-hidden="true">{temp}°</span>)}
          </div>
          <div className="planner-months" role="tablist" aria-label="Month of your visit" onKeyDown={onKeyDown}>
            {MONTH_GUIDE.map((m, i) => (
              <button
                type="button"
                role="tab"
                key={m.month}
                id={'tab-' + m.month}
                ref={(el) => { tabs.current[i] = el; }}
                aria-selected={i === selected}
                aria-controls={'month-' + m.month}
                aria-label={m.month + ', Phoenix ' + m.phoenix + ' degrees, Flagstaff ' + m.flagstaff + ' degrees'}
                tabIndex={i === selected ? 0 : -1}
                onClick={() => setChosen(i)}
              >
                <span className="planner-column" aria-hidden="true">
                  <span className="planner-span" style={{ top: at(m.phoenix), bottom: 'calc(100% - ' + at(m.flagstaff) + ')' }} />
                  <span className="dot dot-phoenix" style={{ top: at(m.phoenix) }}><b>{m.phoenix}°</b></span>
                  <span className="dot dot-flagstaff" style={{ top: at(m.flagstaff) }}><b>{m.flagstaff}°</b></span>
                </span>
                <span className="planner-name" aria-hidden="true">{m.month.slice(0, 3)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {MONTH_GUIDE.map((m, i) => (
        <div className="planner-panel" role="tabpanel" id={'month-' + m.month} aria-labelledby={'tab-' + m.month} hidden={i !== selected} key={m.month}>
          <div className="planner-photo">
            <Photo src={photoSrc(m.photo, 1920)} credit sizes="(max-width: 900px) 100vw, 55vw" />
          </div>
          <div className="planner-advice">
            <p className="planner-month">{m.month}</p>
            <h3>{m.headline}</h3>
            <p className="planner-text">{m.text}</p>
            <ul>
              {m.links.map((link) => <li key={link.label}><Link to={link.to}>{link.label}</Link></li>)}
            </ul>
          </div>
        </div>
      ))}
      <div className="explore-container">
        <p className="story-sources planner-source">Temperatures are NOAA climate normals for 1991 to 2020, at Phoenix Sky Harbor and Flagstaff airports. Event dates are for 2027.</p>
      </div>
    </section>
  );
}
