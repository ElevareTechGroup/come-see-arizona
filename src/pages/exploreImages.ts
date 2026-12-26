import { getNeighborhood } from '../data/lookups';
import { photoSrc, type PhotoKey } from '../data/photos';

// Real photographs only. Where a community has no openly licensed photo of its
// own, it uses a landmark next to it, and the on-page caption names that landmark.

const COUNTY_PHOTOS: Record<string, PhotoKey> = {
  explore: 'monumentvalley',
  maricopa: 'phoenix',
  pinal: 'apachejunction',
  pima: 'saguarosunset',
};

const CITY_PHOTOS: Record<string, PhotoKey> = {
  'phoenix': 'phoenix',
  'scottsdale': 'scottsdale',
  'mesa': 'mesa',
  'chandler': 'chandler',
  'gilbert': 'gilbert',
  'tempe': 'tempe',
  'glendale': 'glendale',
  'peoria': 'peoria',
  'surprise': 'surprise',
  'goodyear': 'goodyear',
  'avondale': 'avondale',
  'buckeye': 'buckeye',
  'queen-creek': 'queencreek',
  'paradise-valley': 'paradisevalley',
  'fountain-hills': 'fountainhills',
  'cave-creek': 'cavecreek',
  'carefree': 'carefree',
  'anthem': 'anthem',
  'litchfield-park': 'litchfield',
  'el-mirage': 'elmirage',
  'youngtown': 'youngtown',
  'sun-city': 'suncity',
  'sun-city-west': 'suncitywest',
  'wickenburg': 'wickenburg',
  'apache-junction': 'apachejunction',
  'gold-canyon': 'goldcanyon',
  'san-tan-valley': 'santan',
  'florence': 'florence',
  'maricopa-city': 'maricopa',
  'casa-grande': 'casagrande',
  'coolidge': 'casagranderuins',
  'eloy': 'picacho',
  'arizona-city': 'arizonacity',
  'tucson': 'tucson',
  'oro-valley': 'orovalley',
  'marana': 'marana',
  'sahuarita': 'sahuarita',
  'green-valley': 'greenvalley',
  'south-tucson': 'southtucson',
  'catalina': 'orovalley',
  'vail': 'vail',
  'tolleson': 'estrella',
};

const NEIGHBORHOOD_PHOTOS: Record<string, PhotoKey> = {
  'roosevelt-row': 'roosevelt',
  'downtown-phoenix': 'phoenix',
  'south-mountain': 'southmountain',
  'ahwatukee': 'southmountain',
  'camelback-east': 'camelback',
  'arcadia': 'camelback',
  'biltmore': 'biltmore',
  'old-town-scottsdale': 'oldtown',
  'mccormick-ranch': 'mccormick',
  'mcdowell-mountain-ranch': 'mcdowell',
  'dc-ranch': 'mcdowell',
  'troon': 'pinnacle',
  'north-scottsdale': 'pinnacle',
  'agritopia': 'agritopia',
  'gilbert-downtown': 'gilbert',
  'mesa-downtown': 'mesa',
  'tempe-downtown': 'tempelake',
  'glendale-downtown': 'glendale',
  'estrella-mountain-ranch': 'goodyear',
  'verrado': 'buckeye',
  'superstition-foothills': 'apachejunction',
  'apache-junction-downtown': 'goldfield',
  'barrio-viejo': 'barrio',
  'armory-park': 'tucson',
  'tucson-downtown': 'tucson',
  'catalina-foothills': 'sabino',
  'florence-downtown': 'florence',
  'wickenburg-downtown': 'wickenburg',
  'casa-grande-downtown': 'casagrande',
  'litchfield-park-historic': 'litchfield',
  'cave-creek-downtown': 'cavecreek',
  'anthem-country-club': 'anthem',
  'anthem-parkside': 'anthem',
};

export function getHeroImage(slug: string): string {
  return photoSrc(COUNTY_PHOTOS[slug.replace(/-county$/, '')] ?? COUNTY_PHOTOS.explore);
}

export const heroImages = { explore: getHeroImage('explore') };

export function getCityImage(slug: string): string {
  const key = CITY_PHOTOS[slug];
  return key ? photoSrc(key) : heroImages.explore;
}

export function getNeighborhoodImage(slug: string): string {
  const key = NEIGHBORHOOD_PHOTOS[slug];
  if (key) return photoSrc(key);
  const parent = getNeighborhood(slug);
  return parent ? getCityImage(parent.citySlug) : heroImages.explore;
}
