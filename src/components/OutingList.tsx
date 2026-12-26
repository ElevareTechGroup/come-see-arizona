import type { ThingToDo } from '../data/cityThings';
import { directionsUrl } from '../data/cityThings';

/** Name, the reason to go, what to know first, and a Google Maps directions button. */
export default function OutingList({ items }: { items: (ThingToDo & { place?: string })[] }) {
  return (
    <ul className="outings">
      {items.map((thing) => (
        <li key={thing.name}>
          <div>
            <h3>{thing.name}</h3>
            {thing.place && <p className="outing-place">{thing.place}</p>}
          </div>
          <div>
            <p>{thing.detail}</p>
            {thing.tip && <p className="outing-tip">{thing.tip}</p>}
          </div>
          <a className="outing-directions" href={directionsUrl(thing.destination)} target="_blank" rel="noopener noreferrer" aria-label={'Directions to ' + thing.name + ' in Google Maps'}>Directions</a>
        </li>
      ))}
    </ul>
  );
}
