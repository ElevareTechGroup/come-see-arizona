import type { PhotoKey } from './photos';

export interface StatewideStory {
  id: string;
  title: string;
  photos: PhotoKey[];
  layout: 'wide' | 'left' | 'right' | 'pair';
  body: string[];
  facts: { label: string; text: string }[];
  link: { to: string; label: string };
  directions: { label: string; place: string };
}

/** The five features on the main Things to Do page. Facts checked December 2026. */
export const STATEWIDE_STORIES: StatewideStory[] = [
  {
    id: 'grand-canyon',
    title: 'Take the back road to the Grand Canyon',
    photos: ['canyonstorm'],
    layout: 'wide',
    body: [
      "Most visitors reach the South Rim through the entrance at Tusayan, park near Mather Point and meet the canyon from the middle of a crowd. The better approach takes a little longer. From Flagstaff, follow Highway 89 north to Cameron, then turn west on Highway 64, which climbs away from the Navajo Nation and enters the park at Desert View. The stone watchtower on the rim there was designed by Mary Colter and finished in 1932, and the murals inside are the work of the Hopi artist Fred Kabotie.",
      "From Desert View the road follows the rim for roughly 25 miles to Grand Canyon Village, past overlooks that visitors who turn around at Mather Point never see. Stop at Lipan Point for a long view of the Colorado River, which stays hidden from much of the South Rim. Plan to reach your last overlook about an hour before sunset, when the shadows begin to separate one ridge from the next. If you can get a room in the park, take it: the crowds thin at dusk, and the first hour of daylight is the quietest you will find there.",
    ],
    facts: [
      { label: 'From Phoenix', text: 'About three and a half hours to the village, longer by way of Desert View' },
      { label: 'Time to allow', text: 'One night at least' },
      { label: 'Before you go', text: 'The rim is near 7,000 feet, so expect ice on the paths in winter' },
    ],
    link: { to: '/things-to-do/day-trips', label: 'More day trips and drives' },
    directions: { label: 'Directions to Desert View', place: 'Desert View Watchtower, Grand Canyon' },
  },
  {
    id: 'sedona',
    title: 'See Sedona early, or see it late',
    photos: ['cathedral'],
    layout: 'left',
    body: [
      "Sedona is a small town with very famous scenery, and by mid-morning on a spring weekend the roads and trailhead lots show it. The way around it is to keep different hours from everyone else, since the rock looks its best when the sun is low and most of the traffic is gone.",
      "Start with Cathedral Rock. The trail is only about six tenths of a mile each way, but it gains some 700 feet, much of it over bare sandstone, and there is one stretch where you will want both hands. If that is not your idea of a morning, go to Red Rock Crossing instead, where Oak Creek runs below the same formation and the walking is easy. Keep the middle of the day for lunch and the galleries at Tlaquepaque, then drive up to Airport Mesa for the end of it.",
    ],
    facts: [
      { label: 'From Phoenix', text: 'About two hours by Interstate 17 and Highway 179' },
      { label: 'Closed', text: 'Highway 89A north through Oak Creek Canyon, with repairs expected to last through much of 2027' },
    ],
    link: { to: '/things-to-do/outdoor-adventures', label: 'More hikes and outdoor trips' },
    directions: { label: 'Directions to Cathedral Rock', place: 'Cathedral Rock Trailhead, Sedona, AZ' },
  },
  {
    id: 'sonoran-desert',
    title: 'Give the desert a slow morning',
    photos: ['saguarodusk'],
    layout: 'wide',
    body: [
      "People expect the desert to be empty, and the Sonoran is anything but. It gets rain in two seasons, winter and late summer, and it supports more than 2,000 kinds of plants. The saguaro, which grows wild almost nowhere else, may be 50 years old or more before it puts out its first arm. The tall ones with five or six were standing long before Arizona became a state in 1912.",
      "Saguaro National Park protects two large stands of them, one on each side of Tucson. In the eastern district a paved loop of about eight miles lets you see the forest from a car or a bicycle. Near Phoenix, the Desert Botanical Garden is the place to learn the names, and the McDowell Sonoran Preserve in Scottsdale, at more than 30,000 acres, is the place to use them. Wherever you go, be on the trail at first light. From May through September that is a matter of safety as much as comfort.",
    ],
    facts: [
      { label: 'Best months', text: 'November through April for walking, May and June for saguaro flowers' },
      { label: 'Time to allow', text: 'A morning near Phoenix, or a full day around Tucson' },
      { label: 'Before you go', text: 'Carry more water than you think you need, and turn back when half of it is gone' },
    ],
    link: { to: '/things-to-do/outdoor-adventures', label: 'Desert trails and parks' },
    directions: { label: 'Directions to Saguaro National Park East', place: 'Saguaro National Park Rincon Mountain Visitor Center' },
  },
  {
    id: 'san-xavier',
    title: 'Stand inside San Xavier del Bac',
    photos: ['sanxavier'],
    layout: 'right',
    body: [
      "Ten miles south of downtown Tucson, on the San Xavier District of the Tohono O’odham Nation, a white church rises out of flat desert with one of its two towers unfinished. Father Eusebio Kino founded the mission in 1692. The present building went up between 1783 and 1797, and although there are several explanations for the missing dome, no one has settled the question.",
      "The outside is what people photograph, but the inside is the reason to come. Nearly every surface is painted, carved or both, in work that has survived more than two centuries of heat and neglect and, more recently, patient restoration. This is a parish church, and people come here every day to pray. Keep your voice low, leave the camera alone during Mass, and afterward look for the vendors who sell fry bread outside.",
    ],
    facts: [
      { label: 'From Phoenix', text: 'About two hours. From downtown Tucson, about 20 minutes' },
      { label: 'Cost', text: 'Free, and donations help pay for the upkeep' },
    ],
    link: { to: '/things-to-do/arts-and-culture', label: 'More museums and historic places' },
    directions: { label: 'Directions to the mission', place: 'San Xavier del Bac Mission, Tucson, AZ' },
  },
  {
    id: 'copper-towns',
    title: 'Spend a night in a copper town',
    photos: ['bisbee', 'jerome'],
    layout: 'pair',
    body: [
      "Copper built two of the most interesting small towns in Arizona and then abandoned them both. Jerome clings to the side of Cleopatra Hill above the Verde Valley. It had about 15,000 people in the 1920s and fewer than 100 by the late 1950s, after the last mine shut in 1953. The ground moved so much during the mining years that the town jail slid more than 200 feet downhill. Artists and shopkeepers took over what was left, and on a clear afternoon the view from the main street runs all the way to the red cliffs around Sedona.",
      "Bisbee, in the mountains near the Mexican border, is larger, more remote and better suited to an overnight stay. Its houses are stacked up the walls of a narrow canyon and joined by long public staircases. The Queen Mine closed in 1975, and visitors now ride into it on the small train that once carried the crews. Spend the afternoon on Main Street and the evening in Brewery Gulch. Most of the day visitors will have left by then.",
    ],
    facts: [
      { label: 'From Phoenix', text: 'About two hours to Jerome, three and a half to Bisbee' },
      { label: 'Time to allow', text: 'An afternoon for Jerome, a night for Bisbee' },
      { label: 'Before you go', text: 'Reserve the Queen Mine tour, and bring a jacket for it in any season' },
    ],
    link: { to: '/things-to-do/day-trips', label: 'More old towns and road trips' },
    directions: { label: 'Directions to the Queen Mine', place: 'Queen Mine Tours, Bisbee, AZ' },
  },
];

/** One line for each guide, in the order shown. The first two are shown large. */
export const GUIDE_INTROS: { slug: string; text: string }[] = [
  { slug: 'outdoor-adventures', text: "Desert summits, canyon trails and the lakes where the Valley goes to cool off, with the closures that matter this season." },
  { slug: 'day-trips', text: "Which places you can comfortably reach and return from in a day, and which ones deserve a night." },
  { slug: 'arts-and-culture', text: "The Heard Museum, Taliesin West and the Spanish missions, along with the ancient sites that are older than any of them." },
  { slug: 'sports', text: "All ten spring training ballparks, the professional teams, and rodeos that date to the 1880s and 1920s." },
  { slug: 'golf', text: "Courses the public can book, from city layouts to desert resorts, and which months to avoid while the fairways are being reseeded." },
  { slug: 'family-fun', text: "Zoos, caverns, trains and observatories, along with where to take children when it is 110 degrees." },
  { slug: 'tours', text: "Balloons, jeeps, lake cruises and a decommissioned missile silo, with advice on what to reserve ahead." },
  { slug: 'spa-and-wellness', text: "Resort spas that welcome day guests, and the ones that keep their doors closed to them." },
  { slug: 'shopping', text: "Native art bought from people who can tell you who made it, old mining towns, and the big Valley malls." },
  { slug: 'nightlife', text: "Jazz rooms, concert halls and saloons, including one whose bar was carried out of the 1900 Prescott fire." },
];
