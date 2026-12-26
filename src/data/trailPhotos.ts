import { photoSrc, type PhotoKey } from './photos';

// The trail itself where a real photo exists, otherwise the range or park it is in.
const TRAIL_PHOTOS: Record<string, PhotoKey> = {
  'camelback-echo-canyon': 'camelback',
  'camelback-cholla': 'camelback',
  'piestewa-peak': 'piestewa',
  'toms-thumb': 'mcdowell',
  'pinnacle-peak': 'pinnacle',
  'gateway-loop': 'mcdowell',
  'sunrise-peak': 'mcdowell',
  'lost-dog-wash': 'mcdowell',
  'browns-ranch': 'mcdowell',
  'south-mountain-mormon': 'southmountain',
  'papago-hole-in-rock': 'papago',
  'double-butte-loop': 'papago',
  'lookout-mountain': 'piestewa',
  'peralta-fremont-saddle': 'weavers',
  'flatiron-siphon-draw': 'apachejunction',
  'usery-wind-cave': 'apachejunction',
  'pass-mountain': 'apachejunction',
  'estrella-competitive': 'estrella',
  'white-tank-waterfall': 'whitetank',
  'victory-steps-verrado': 'verrado',
  'airport-mesa': 'sedona',
  'cathedral-rock': 'cathedral',
  'devils-bridge': 'devilsbridge',
  'bell-rock-courthouse': 'bellrock',
  'mescal-courthouse': 'courthouse',
  'boynton-canyon': 'boynton',
  'west-fork-oak-creek': 'westfork',
  'seven-falls-sabino': 'sabino',
  'tumamoc-hill': 'tumamoc',
  'wasson-peak': 'saguarosunset',
  'valley-view-overlook': 'saguarodusk',
  'tanque-verde-ridge': 'saguaroeast',
  'romero-pools': 'orovalley',
  'finger-rock': 'marana',
  'humphreys-peak': 'humphreys',
  'kachina-trail': 'abineau',
  'walnut-canyon': 'walnut',
  'south-kaibab-ooh-aah': 'southkaibab',
  'bright-angel-indian-garden': 'brightangel',
  'rim-trail': 'southrim',
  'north-kaibab-coconino': 'northkaibab',
};

export function getTrailImage(slug: string, region: string): string {
  const key = TRAIL_PHOTOS[slug];
  if (key) return photoSrc(key);
  if (/sedona/i.test(region)) return photoSrc('courthouse');
  if (/tucson/i.test(region)) return photoSrc('sabino');
  if (/flagstaff/i.test(region)) return photoSrc('abineau');
  if (/grand canyon/i.test(region)) return photoSrc('southrim');
  return photoSrc('southmountain');
}
