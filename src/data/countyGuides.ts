import type { PhotoKey } from './photos';

export interface CountyGuide {
  tagline: string;
  lead: string;
  about: string[];
  /** places worth the drive that are not tied to one town; `to` is a page on this site */
  places: { name: string; photo: PhotoKey; detail: string; to: string; link: string }[];
}

/** Hand-written openings for the three county pages. Facts checked in December 2026. */
export const COUNTY_GUIDES: Record<string, CountyGuide> = {
  maricopa: {
    tagline: 'Phoenix and the 24 other cities and towns around it that we cover',
    lead: 'Maricopa County is larger than New Jersey, and more than half of everyone in Arizona lives in it. Nearly all of them are in the Salt River Valley, the wide basin that people here simply call the Valley, with Phoenix in the middle and empty desert beginning where the last subdivisions stop.',
    about: [
      'The Hohokam dug hundreds of miles of canals here centuries before Phoenix was founded, and the farm towns of the 1800s reopened some of them. Mesa, Tempe, Glendale, Peoria and Gilbert all began as separate places with fields between them. Houses have since filled the gaps, so that today you can cross four cities in half an hour and notice only that the street signs have changed color.',
      'They are still separate governments, though, with their own taxes, water and rules, and there are pockets of county land inside several of them. When you compare two houses, compare the cities as well.',
      'Distance is the other thing to understand. Wickenburg, in the northwest corner, is about 90 miles from Queen Creek, in the southeast. People talk about the East Valley and the West Valley as if they were different places, and for the purpose of getting to work in the morning they are.',
    ],
    places: [
      { name: 'South Mountain Park', photo: 'southmountain', detail: 'More than 16,000 acres inside the Phoenix city limits, with a paved road to a lookout over the whole Valley.', to: '/explore/city/phoenix', link: 'Phoenix guide' },
      { name: 'McDowell Sonoran Preserve', photo: 'mcdowell', detail: 'About 30,500 acres of protected desert in Scottsdale, free to enter, with trailheads that have water and restrooms.', to: '/trails', link: 'Trails near Phoenix' },
      { name: 'White Tank Mountain Regional Park', photo: 'whitetank', detail: 'The largest of the county parks, 29,271 acres on the west side, where a short walk leads to a canyon that runs with water after rain.', to: '/trails', link: 'Trails near Phoenix' },
    ],
  },
  pinal: {
    tagline: 'The farm and railroad country between Phoenix and Tucson',
    lead: 'Pinal County fills the space between Phoenix and Tucson, and for most of its history that is how people treated it, as something to drive through. Cotton and the railroad built its older towns. Houses are now building the newer ones, especially along the northern edge, where San Tan Valley became a town of its own in 2025.',
    about: [
      'Florence, founded in 1866, is the county seat and one of the oldest towns in the state. Casa Grande and Eloy grew up along the Southern Pacific, Coolidge around cotton, and Apache Junction where the road to the dams left the highway. Maricopa had about a thousand people in 2000 and more than 58,000 by 2020.',
      'Prices are generally lower than in Maricopa County, and the trade is usually time on the road. Three routes carry most of the traffic to Phoenix, Interstate 10, State Route 347 and Hunt Highway, and all of them are crowded at the hours you would expect.',
      'Water deserves a question of its own here. Within the state’s managed groundwater areas, a new subdivision has to show a 100-year supply before lots can be sold, but a parcel split off outside a subdivision may depend on a private well or a hauled tank. Ask for the paperwork before you make an offer on land.',
    ],
    places: [
      { name: 'Casa Grande Ruins', photo: 'casagranderuins', detail: 'A four-story earthen building from about 1350, in Coolidge. In 1892 it became the first archaeological site the federal government set aside for protection.', to: '/explore/city/coolidge', link: 'Coolidge guide' },
      { name: 'Picacho Peak State Park', photo: 'picacho', detail: 'The sharp summit beside Interstate 10, with steel cables on the upper trail and poppies on the slopes after a wet winter.', to: '/explore/city/eloy', link: 'Eloy guide' },
      { name: 'Goldfield and Lost Dutchman', photo: 'goldfield', detail: 'A ghost town and a state park side by side at the foot of the Superstition Mountains, a few minutes from Apache Junction.', to: '/explore/city/apache-junction', link: 'Apache Junction guide' },
    ],
  },
  pima: {
    tagline: 'Tucson, the towns around it and a great deal of open desert',
    lead: 'Pima County is Tucson and the country around it, with mountains on every side and the Mexican border along the bottom. It was one of the four counties Arizona began with in 1864. The city is older than that by nearly a century, and older still if you count the villages that were here before the Spanish arrived.',
    about: [
      'About a third of the people in the county live outside any city or town, a much larger share than around Phoenix. The Catalina Foothills, Green Valley, Vail and Tanque Verde are all unincorporated, which means the county handles roads, planning and the sheriff’s patrol. Oro Valley, Marana, Sahuarita and South Tucson have their own governments.',
      'A large part of the west is the Tohono O’odham Nation, which is its own government as well. Much of the rest is protected in some way: both halves of Saguaro National Park, the Santa Catalina and Rincon mountains, and ranches the county has bought to keep them from being subdivided.',
      'Tucson sits about 1,300 feet higher than Phoenix and runs a few degrees cooler through the summer. The rains of July and August are heavier here, and washes that are dry all spring can close roads for an hour or two in an afternoon.',
    ],
    places: [
      { name: 'Saguaro National Park', photo: 'saguaroeast', detail: 'One half is on each side of Tucson. The western half has the denser cactus and the better sunset, and the eastern half the longer trails.', to: '/explore/city/tucson', link: 'Tucson guide' },
      { name: 'Mission San Xavier del Bac', photo: 'sanxavier', detail: 'Founded in 1692 and finished in its present form in 1797, on the Tohono O’odham Nation nine miles south of downtown. It is still a parish church.', to: '/explore/city/tucson', link: 'Tucson guide' },
      { name: 'Sabino Canyon', photo: 'sabino', detail: 'A stream running out of the Catalinas at the edge of the city, with an electric shuttle for anyone who would rather not walk back.', to: '/trails', link: 'Trails near Tucson' },
    ],
  },
};