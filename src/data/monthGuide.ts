import type { PhotoKey } from './photos';

export interface MonthGuide {
  month: string;
  /** average daily high, NOAA U.S. Climate Normals 1991 to 2020 */
  phoenix: number;
  flagstaff: number;
  headline: string;
  text: string;
  photo: PhotoKey;
  links: { label: string; to: string }[];
}

const HIKING = '/things-to-do/outdoor-adventures';
const TRIPS = '/things-to-do/day-trips';
const SPORTS = '/things-to-do/sports';
const ARTS = '/things-to-do/arts-and-culture';
const FAMILY = '/things-to-do/family-fun';
const TOURS = '/things-to-do/tours';
const SPAS = '/things-to-do/spa-and-wellness';
const SHOPPING = '/things-to-do/shopping';
const GOLF = '/things-to-do/golf';

/** Phoenix Sky Harbor and Flagstaff Pulliam. Event dates are for 2027 and expire. */
export const MONTH_GUIDE: MonthGuide[] = [
  { month: 'January', phoenix: 68, flagstaff: 43, photo: 'humphreys', headline: 'Hike the desert and ski the mountain', text: "Phoenix and Tucson are at their most comfortable, with cool mornings and clear afternoons, while Flagstaff has snow on the ground and a ski area above town. Collector cars take over Scottsdale when Barrett-Jackson runs from January 23 to 31, so reserve a room early if your dates overlap.", links: [{ label: 'Desert hikes', to: HIKING }, { label: 'Barrett-Jackson', to: SPORTS }, { label: 'Golf in high season', to: GOLF }] },
  { month: 'February', phoenix: 71, flagstaff: 46, photo: 'mcdowell', headline: 'Expect company, and book early', text: "Several of the biggest events of the year land in the same few weeks. The Phoenix Open runs from February 8 to 14, the main Tucson gem show from February 11 to 14, and spring training begins on February 19. The weather explains it: warm enough for lunch outdoors and still cool enough to walk all day.", links: [{ label: 'Spring training ballparks', to: SPORTS }, { label: 'Tubac arts festival', to: ARTS }, { label: 'Desert hikes', to: HIKING }] },
  { month: 'March', phoenix: 78, flagstaff: 52, photo: 'sloan', headline: 'Baseball by day, wildflowers if it rained', text: "Fifteen teams play in ten ballparks around Phoenix until late in the month, and NASCAR comes to Avondale from March 12 to 14. After a wet winter, poppies cover the slopes at Picacho Peak around the middle of March. Sedona is busy too, so start your hikes at sunrise.", links: [{ label: 'Spring training ballparks', to: SPORTS }, { label: 'Where to see wildflowers', to: HIKING }, { label: 'The Heard Museum fair', to: SHOPPING }] },
  { month: 'April', phoenix: 86, flagstaff: 59, photo: 'bellrock', headline: 'Go to Sedona and the Grand Canyon', text: "The desert is warming up, and the middle elevations are now the place to be. Sedona has long mild days, the South Rim is losing its last ice, and the baseball crowds have gone home. In Phoenix, plan on being outside before ten and again after dinner.", links: [{ label: 'Sedona hikes', to: HIKING }, { label: 'Day trips and drives', to: TRIPS }, { label: 'Jeep and balloon tours', to: TOURS }] },
  { month: 'May', phoenix: 95, flagstaff: 68, photo: 'saguaroeast', headline: 'See the saguaros bloom, then head north', text: "White flowers open on the saguaros around Tucson from late April into June, and they are at their freshest just after sunrise. By midday the low desert is too hot for a long walk. Flagstaff is in the upper sixties, with cold nights, and its trails are far quieter than they will be in July.", links: [{ label: 'Saguaro National Park', to: TRIPS }, { label: 'Flagstaff trails', to: HIKING }, { label: 'Resort spas', to: SPAS }] },
  { month: 'June', phoenix: 104, flagstaff: 79, photo: 'southrim', headline: 'Climb to 7,000 feet', text: "June is hot and usually dry, and the high country is the answer to it. The rim of the Grand Canyon and the pine forest around Flagstaff are warm by day and cool at night. The forests can be at risk of fire before the summer rain arrives, so check for closures before you set out.", links: [{ label: 'The Grand Canyon', to: TRIPS }, { label: 'High country hikes', to: HIKING }, { label: 'Indoor days with kids', to: FAMILY }] },
  { month: 'July', phoenix: 107, flagstaff: 82, photo: 'lightning', headline: 'Stay for the storms', text: "Phoenix is at its hottest, and also at its most dramatic, as afternoon storms build over the mountains and light up the evening. Resorts lower their rates, so a pool, a spa and a museum make a good weekend. Prescott’s rodeo falls over the Fourth, a mile up. In the mountains, finish your hike by noon.", links: [{ label: 'Resort spas', to: SPAS }, { label: 'Prescott’s rodeo', to: SPORTS }, { label: 'Museums', to: ARTS }] },
  { month: 'August', phoenix: 105, flagstaff: 79, photo: 'abineau', headline: 'Split your time between pine and pool', text: "The rains have turned the high country green, and Flagstaff’s afternoons stay in the seventies. In the Valley the resort rates are still low. Slot canyons and desert washes can flood from a storm many miles away, so take warnings seriously and go into a canyon only with a guide who is watching the sky.", links: [{ label: 'High country hikes', to: HIKING }, { label: 'Antelope Canyon and Page', to: TRIPS }, { label: 'Resort spas', to: SPAS }] },
  { month: 'September', phoenix: 100, flagstaff: 74, photo: 'watson', headline: 'Give the north a full week', text: "Children are back at school, the storms are fading, and northern Arizona settles into some of its best weather of the year. It is a fine month for Flagstaff, Prescott and the canyon country around Page. Phoenix still feels like summer, and many golf courses begin to close for reseeding.", links: [{ label: 'Prescott and Page', to: TRIPS }, { label: 'Tours worth booking', to: TOURS }, { label: 'Northern hikes', to: HIKING }] },
  { month: 'October', phoenix: 89, flagstaff: 64, photo: 'balloon', headline: 'Follow the color down the mountain', text: "Aspens turn gold above Flagstaff early in the month, and the cottonwoods along the Verde River follow a few weeks later. Evenings in Phoenix become pleasant again, and patios fill. The Fall League brings top baseball prospects to the spring training parks, with small crowds and easy seats.", links: [{ label: 'Verde Canyon Railroad', to: TOURS }, { label: 'Fall baseball', to: SPORTS }, { label: 'Fall hikes', to: HIKING }] },
  { month: 'November', phoenix: 77, flagstaff: 52, photo: 'desertgarden', headline: 'Come back to the desert', text: "After five hot months, the low country is a pleasure again. Trails around Phoenix and Tucson are at their best, balloon companies add evening flights, and the trees at Boyce Thompson Arboretum turn late in the month, when most of the country has finished. The North Rim closes for the winter.", links: [{ label: 'Desert hikes', to: HIKING }, { label: 'Boyce Thompson Arboretum', to: TRIPS }, { label: 'Balloon flights', to: TOURS }] },
  { month: 'December', phoenix: 66, flagstaff: 43, photo: 'monumentsnow', headline: 'Go north for the snow, south for the sun', text: "The South Rim is open all winter, and a dusting of snow on red rock is worth packing a coat for. Down in the Valley, afternoons are mild and the zoo lights up after dark. The Polar Express leaves from Williams through the holidays and sells out, so buy those tickets well ahead.", links: [{ label: 'The Grand Canyon in winter', to: TRIPS }, { label: 'Holiday outings with kids', to: FAMILY }, { label: 'Museums', to: ARTS }] },
];
