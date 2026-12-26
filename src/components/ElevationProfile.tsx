import { useEffect, useRef, useState } from 'react';
import { STOPS, TERRAIN } from '../data/elevation';
import { photoSrc } from '../data/photos';
import Photo from './Photo';

const TOP = 17500; // feet at the top edge of the drawing
const W = 1000;
const H = 400;
const x = (index: number) => 40 + (index / (TERRAIN.length - 1)) * (W - 80);
const y = (feet: number) => H - (feet / TOP) * H;

const terrainPath = `M0 ${H} L0 ${y(TERRAIN[0])} `
  + TERRAIN.map((feet, i) => `L${x(i).toFixed(1)} ${y(feet).toFixed(1)}`).join(' ')
  + ` L${W} ${y(TERRAIN[TERRAIN.length - 1])} L${W} ${H} Z`;

/** What grows where. Boundaries are the usual rough elevations for Arizona. */
const ZONES = [
  { name: 'Desert', from: 0, to: 3500, color: '#E0A526' },
  { name: 'Grassland and oak', from: 3500, to: 6000, color: '#8E9B4B' },
  { name: 'Ponderosa pine', from: 6000, to: 9000, color: '#2F7A57' },
  { name: 'Spruce, then bare rock', from: 9000, to: TOP, color: '#FFFFFF' },
];

/** Labels lifted clear of the ground beside them and of their neighbors. */
const LABEL_FEET: Record<string, number> = {
  Prescott: 6900,
  Sedona: 9300,
  Flagstaff: 10400,
  'South Rim': 8000,
  'Phantom Ranch': 11600,
  'North Rim': 9000,
};

/** Current temperature at each stop. Stays blank if the request fails. */
function useTemperatures(): number[] | null {
  const [temps, setTemps] = useState<number[] | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const url = 'https://api.open-meteo.com/v1/forecast'
      + `?latitude=${STOPS.map(s => s.lat).join(',')}&longitude=${STOPS.map(s => s.lng).join(',')}`
      + `&elevation=${STOPS.map(s => Math.round(s.feet / 3.28084)).join(',')}`
      + '&current=temperature_2m&temperature_unit=fahrenheit&timezone=America%2FPhoenix';
    const timer = setTimeout(() => {
      fetch(url, { signal: controller.signal })
        .then(res => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
        .then((data: Array<{ current: { temperature_2m: number } }>) => {
          const values = data.map(d => Math.round(d.current.temperature_2m));
          if (values.length === STOPS.length && values.every(Number.isFinite)) setTemps(values);
        })
        .catch(() => { /* leave temperatures out */ });
    }, 600);
    return () => { clearTimeout(timer); controller.abort(); };
  }, []);
  return temps;
}

export default function ElevationProfile() {
  const [active, setActive] = useState(7);
  const temps = useTemperatures();
  const stop = STOPS[active];
  const scroller = useRef<HTMLDivElement>(null);

  // On narrow screens the drawing scrolls sideways; start at the chosen stop.
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = (x(STOPS[active].index) / W) * el.scrollWidth - el.clientWidth / 2;
  }, [active]);

  return (
    <div className="elev">
      <div className="elev-scroll" ref={scroller}>
        <div className="elev-chart">
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
            <defs><clipPath id="elev-land"><path d={terrainPath} /></clipPath></defs>
            <g clipPath="url(#elev-land)">
              {ZONES.map(z => (
                <rect key={z.name} x={0} width={W} y={y(z.to)} height={y(z.from) - y(z.to)} fill={z.color} />
              ))}
            </g>
          </svg>
          {STOPS.map((s, i) => {
            const labelFeet = LABEL_FEET[s.name] ?? s.feet;
            return (
              <button
                key={s.name}
                type="button"
                className={`elev-stop ${i === active ? 'is-active' : ''}`}
                style={{
                  left: `${(x(s.index) / W) * 100}%`,
                  bottom: `${(s.feet / TOP) * 100}%`,
                  '--lift': `${((labelFeet - s.feet) / TOP) * 100}cqh`,
                } as React.CSSProperties}
                onClick={() => setActive(i)}
                aria-pressed={i === active}
              >
                <span className="elev-label">
                  <span className="elev-name">{s.name}</span>
                  <span className="elev-feet">{s.feet.toLocaleString('en-US')} ft</span>
                  <span className="elev-temp">{temps ? `${temps[i]}°F now` : ' '}</span>
                </span>
                <span className="elev-stem" aria-hidden="true" />
                <span className="elev-dot" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>

      <ul className="elev-zones wrap" aria-label="Color key">
        {ZONES.map(z => (
          <li key={z.name}><span style={{ background: z.color }} aria-hidden="true" />{z.name}</li>
        ))}
      </ul>

      <div className="elev-detail wrap" aria-live="polite">
        <figure>
          <Photo key={stop.name} src={photoSrc(stop.photo)} credit sizes="(max-width: 768px) 100vw, 620px" />
        </figure>
        <div>
          <h3>{stop.name}</h3>
          <p>{stop.text}</p>
          {stop.href && <a className="text-link" href={stop.href}>{stop.linkLabel}</a>}
        </div>
      </div>
    </div>
  );
}
