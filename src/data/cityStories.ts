/**
 * Hand-written local guides for city pages. Scottsdale is the model.
 * Facts were checked in December 2026 against the pages in `sources`.
 * Describe the place, never who should live there.
 */

import type { PhotoKey } from './photos';

export interface StoryPlace {
  name: string;
  /** straight-line distance shown on the milepost */
  marker: string;
  text: string;
  photo?: PhotoKey;
  links?: { label: string; href: string }[];
}

export interface CityStory {
  subtitle: string;
  areasTitle: string;
  areasIntro: string;
  areas: StoryPlace[];
  areasNote: string;
  dayTitle: string;
  dayIntro: string;
  day: { when: string; title: string; text: string }[];
  buyingTitle: string;
  buying: { title: string; text: string }[];
  closing: { title: string; text: string; button: string };
  faqs: { question: string; answer: string }[];
  sources: { label: string; href: string }[];
}

export const CITY_STORIES: Record<string, CityStory> = {
  scottsdale: {
    subtitle: 'One city, 31 miles long. It changes as you drive north.',
    areasTitle: 'Five Scottsdales, from south to north',
    areasIntro: 'Scottsdale Road runs almost the whole length of the city, and following it takes you through at least five places that have little in common beyond the name. The mileposts show how far each one is from Old Town, measured in a straight line.',
    areas: [
      {
        name: 'South Scottsdale',
        marker: '2 miles south',
        text: 'The older end of the city lies on both sides of McDowell Road, where most of the houses went up in the 1950s and 1960s and some have since given way to new ones. SkySong, Arizona State University’s innovation center, stands at the corner of McDowell and Scottsdale roads, and Tempe begins just to the south.',
      },
      {
        name: 'Old Town',
        marker: 'Start here',
        photo: 'oldtown',
        text: 'You can park once here and walk all day, among galleries in the daytime and restaurants and bars after dark. On most Thursday evenings the galleries stay open from 7 to 9 for ArtWalk, which is free. If you are thinking of living nearby, come on a Saturday night as well as a Tuesday morning before you settle on a street.',
        links: [{ label: 'Old Town Scottsdale', href: '/explore/neighborhood/old-town-scottsdale' }],
      },
      {
        name: 'McCormick Ranch',
        marker: '4 miles north',
        photo: 'mccormick',
        text: 'This community was laid out around lakes, golf courses and paved paths. The Indian Bend Wash Greenbelt passes through it, an 11-mile chain of parks that began as a flood control project. Because the main path has more than 24 bridges and underpasses, you can ride for miles without stopping at a large intersection.',
        links: [{ label: 'McCormick Ranch', href: '/explore/neighborhood/mccormick-ranch' }],
      },
      {
        name: 'Kierland',
        marker: '9 miles north',
        text: 'Two outdoor shopping districts, Kierland Commons and Scottsdale Quarter, face each other across Scottsdale Road, with homes above and beside the stores. Kierland Commons has a Scottsdale mailing address but is actually in Phoenix, so check which city a home is in before you sign anything. The answer decides your services, taxes and rental rules.',
        links: [{ label: 'Kierland', href: '/explore/neighborhood/kierland' }],
      },
      {
        name: 'North Scottsdale',
        marker: '12 to 24 miles north',
        photo: 'pinnacle',
        text: 'As the road climbs, the lots grow larger and the saguaros take over. You pass DC Ranch, Grayhawk and Troon first, and eventually Desert Mountain, 24 miles from Old Town and close to the city’s northern edge. This is the desert people picture when they think of Scottsdale, and it is a long drive from downtown and the airport.',
        links: [
          { label: 'DC Ranch', href: '/explore/neighborhood/dc-ranch' },
          { label: 'Grayhawk', href: '/explore/neighborhood/grayhawk' },
          { label: 'Troon', href: '/explore/neighborhood/troon' },
        ],
      },
    ],
    areasNote: 'New to the Valley? Before you fall in love with a home, let’s take your daily commute for a test drive. We know these roads and what to expect when it matters most.',
    dayTitle: 'See it all in one day',
    dayIntro: 'Plan the day backward from sunset, which comes at about 5:20 in early December and 7:40 in late June, and leave the desert for the last of the light.',
    day: [
      { when: 'Morning', title: 'Coffee, then the galleries', text: 'Have breakfast at Grounds on 2nd, at 3703 N. 69th Street, and then walk over to the galleries on Main Street and Marshall Way, which are only a few blocks away.' },
      { when: 'Late morning', title: 'The Greenbelt on foot or by bike', text: 'Join the path near McCormick Ranch and follow it past the lakes for as long as you like, on foot or on a rented bicycle. In summer, put this first, before the heat arrives.' },
      { when: 'Midday', title: 'Lunch and shops at Kierland', text: 'Kierland Commons and Scottsdale Quarter are across the street from each other, so you can leave the car at one, have lunch and walk to both.' },
      { when: 'Afternoon', title: 'Into the desert', text: 'The Gateway Trailhead, at 18333 N. Thompson Peak Parkway, leads directly into the McDowell Sonoran Preserve. Entry is free, and the trails are open from sunrise to sunset. Carry more water than you think you will need.' },
      { when: 'Sunset', title: 'Dinner with the view', text: 'Book a window or patio table at elements, at Sanctuary Camelback Mountain in Paradise Valley, 45 minutes before the sun goes down. For the whole valley at once, Orange Sky is on the 15th floor of Talking Stick Resort and opens at 5, Tuesday to Saturday.' },
    ],
    buyingTitle: 'What surprises buyers here',
    buying: [
      { title: 'The rules change from gate to gate', text: 'DC Ranch alone has four villages and 26 neighborhoods, and two streets in the same community can have different gates, fees and restrictions. Ask for the documents that cover the exact neighborhood, and read them before your inspection period ends.' },
      { title: 'A short-term rental needs two yeses', text: 'The city requires a yearly license, at $250 for each property, for any home rented for less than 30 days, and the county and state have requirements of their own. The homeowners association must allow it too, and some prohibit short stays altogether. Confirm both before you make an offer.' },
      { title: 'You may not have to join the golf club', text: 'Buying in a golf community does not always mean joining a club. Membership at the Country Club at DC Ranch is separate from owning a home there, and Grayhawk and Troon North sell tee times to the public. At Desert Mountain some homes come with access to club membership and others do not, so ask which kind you are looking at.' },
    ],
    closing: {
      title: 'Tell us how you want a Saturday to feel',
      text: 'Perhaps it is coffee within walking distance, a bicycle ride beside the water or a trail that starts at the back gate. Tell us, and we will show you which part of the city to look at first.',
      button: 'Ask Incyte Realty',
    },
    faqs: [
      { question: 'Can I rent out a home in Scottsdale short term?', answer: 'Often, but you need permission twice. The city requires a yearly license, $250 for each property, for stays of less than 30 days, and there are county and state requirements too. The homeowners association may also limit or ban short stays. Confirm both before you buy.' },
      { question: 'Do I have to join the golf club if I buy on a course?', answer: 'It depends on the community. The Country Club at DC Ranch is not tied to home ownership, and Grayhawk and Troon North are open to the public. At Desert Mountain, some homes come with access to club membership and others do not.' },
    ],
    sources: [
      { label: 'City of Scottsdale, short-term rentals', href: 'https://www.scottsdaleaz.gov/codes-and-ordinances/vacation-and-short-term-rentals/information-for-owners-and-operators' },
      { label: 'City of Scottsdale, Greenbelt', href: 'https://www.scottsdaleaz.gov/parks/greenbelt' },
      { label: 'DC Ranch', href: 'https://dcranch.com/about-us/residential-villages/' },
      { label: 'Grayhawk Golf Club', href: 'https://www.grayhawkgolf.com/' },
      { label: 'Desert Mountain', href: 'https://www.desertmountain.com/membership-information/' },
    ],
  },
};
