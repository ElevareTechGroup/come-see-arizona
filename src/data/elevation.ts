import type { PhotoKey } from './photos';

/**
 * Ground elevation in feet, sampled along straight lines between the stops
 * below, Yuma to the North Rim (Open-Meteo / Copernicus DEM). Horizontal
 * spacing is compressed so every stop has room; heights are to scale.
 */
export const TERRAIN: number[] = [141,213,335,495,318,407,600,538,492,620,561,512,617,728,1860,1165,2011,1660,2267,3153,2264,2687,2313,2418,1798,1749,2041,1886,2041,2280,2228,2188,2612,2949,2389,2264,2178,2106,2041,2060,2047,1939,1854,1919,1696,1552,1499,1453,1404,1663,1909,1260,1224,1211,1178,1175,1286,1119,1086,1135,1217,1280,1325,1457,1568,1647,2365,1736,2057,3248,3911,7067,6526,5787,5745,5863,7083,6158,5367,5456,5141,4852,5259,6010,7822,3711,3514,3911,3930,4209,4350,5699,5568,6440,6480,6713,6598,6631,6752,6857,7008,6932,6909,6985,7060,7198,7434,7759,8343,9259,10509,11634,12633,8898,8071,8533,7592,7444,7162,6637,6535,6572,6460,6499,6539,6460,6457,6555,6388,6552,6663,6798,6906,6991,6768,6814,6804,6900,6804,6024,4980,4934,5020,4022,3579,3097,3527,2556,2460,3694,3996,4052,4154,4925,5338,4728,6772,5049,8200];

export interface ElevationStop {
  name: string;
  index: number;
  feet: number;
  lat: number;
  lng: number;
  photo: PhotoKey;
  text: string;
  href?: string;
  linkLabel?: string;
}

export const STOPS: ElevationStop[] = [
  { name: 'Yuma', index: 0, feet: 141, lat: 32.6927, lng: -114.6277, photo: 'yuma', text: 'Low desert on the Colorado River. Winter is the season here, when the days are mild and the snowbirds are in.' },
  { name: 'Tucson', index: 34, feet: 2389, lat: 32.2226, lng: -110.9747, photo: 'barrio', text: 'Saguaro country, with adobe barrios, a working Spanish mission and a food scene UNESCO took notice of.', href: '/explore/city/tucson', linkLabel: 'See the Tucson guide' },
  { name: 'Phoenix', index: 58, feet: 1086, lat: 33.4484, lng: -112.074, photo: 'southmountain', text: 'Desert peaks inside the city limits. In summer, be off the trail by mid-morning. In winter, hike whenever you like.', href: '/explore/city/phoenix', linkLabel: 'See the Phoenix guide' },
  { name: 'Prescott', index: 78, feet: 5367, lat: 34.54, lng: -112.4685, photo: 'watson', text: 'Granite lakes and pines, and saloons on Whiskey Row facing the courthouse square.', href: '/articles/prescott-old-west', linkLabel: 'Read about Prescott' },
  { name: 'Sedona', index: 90, feet: 4350, lat: 34.8697, lng: -111.761, photo: 'cathedral', text: 'Red sandstone at the edge of the high country. Trailhead parking fills early, so start at first light.', href: '/articles/sedona-red-rocks', linkLabel: 'Read about Sedona' },
  { name: 'Flagstaff', index: 102, feet: 6909, lat: 35.1983, lng: -111.6513, photo: 'flagstaff', text: 'A railroad town in the ponderosa forest, with Route 66 through the middle and some of the darkest city skies in the country.', href: '/articles/flagstaff-mountain-town', linkLabel: 'Read about Flagstaff' },
  { name: 'Humphreys Peak', index: 112, feet: 12633, lat: 35.3464, lng: -111.678, photo: 'humphreys', text: 'The highest point in Arizona, well above the tree line. Snow can hang on into early summer.', href: '/trails/humphreys-peak', linkLabel: 'See the trail guide' },
  { name: 'South Rim', index: 138, feet: 6804, lat: 36.0544, lng: -112.1401, photo: 'southrim', text: 'The Grand Canyon most people picture. Be at the rim for sunrise, then walk away from the crowd.', href: '/trails/rim-trail', linkLabel: 'See the Rim Trail' },
  { name: 'Phantom Ranch', index: 148, feet: 2460, lat: 36.1055, lng: -112.095, photo: 'southkaibab', text: 'The bottom of the canyon, more than 4,300 feet below the South Rim. You get here on foot, by mule or by river.', href: '/trails/bright-angel-indian-garden', linkLabel: 'See Bright Angel Trail' },
  { name: 'North Rim', index: 158, feet: 8200, lat: 36.1977, lng: -112.0526, photo: 'northkaibab', text: 'Higher, cooler and quieter than the south side. The road closes for winter, and it is worth checking park alerts at any time of year.', href: '/trails/north-kaibab-coconino', linkLabel: 'See North Kaibab Trail' },
];
