import { photoSrc } from './photos';
import type { PhotoKey } from './photos';
import type { ThingsToDoCategory } from './thingsToDo';
import type { GuideStory } from './guideStories';

// Eat and Drink, and Where to Stay. Every place was checked for closure in December 2026.
// Restaurants close often: recheck this file whenever the events are rechecked.

export type PlaceGuideData = ThingsToDoCategory;

/** Michelin Guide Southwest, first edition, announced August 26, 2026. */
export const BIB_GOURMAND = [
  { name: 'FnB', place: 'Scottsdale', text: 'Vegetables from Arizona farms and a deep list of Arizona wine' },
  { name: 'Huarachis Taqueria', place: 'Downtown Phoenix', text: 'Tacos from René Andrade, who also owns Bacanora' },
  { name: 'Kid Sister', place: 'Uptown Phoenix', text: 'A wine bar and bistro with about 40 seats' },
  { name: 'Little Miss BBQ', place: 'Phoenix', text: 'Central Texas brisket, sold until it runs out' },
  { name: 'Lom Wong', place: 'Roosevelt Row, Phoenix', text: 'Family and regional recipes from Thailand' },
  { name: 'Pizzeria Bianco', place: 'Heritage Square, Phoenix', text: 'The wood-fired pizza that made Phoenix famous for it' },
  { name: 'Valentine', place: 'Phoenix', text: 'Coffee by day, a wood-fired kitchen by night' },
];

export const MICHELIN_RECOMMENDED = [
  { place: 'Phoenix', names: ['Bacanora', 'Christopher’s at Wrigley Mansion', 'The Fry Bread House', 'Glai Baan', 'Latha', 'Pretty Penny', 'Tratto'] },
  { place: 'Scottsdale and Paradise Valley', names: ['Hush Public House', 'Indibar', 'Reserve', 'ShinBay'] },
  { place: 'Flagstaff', names: ['Atria'] },
];

/** Towns that work well as a base. */
export const BASES: { name: string; photo: PhotoKey; to: string; text: string }[] = [
  {
    name: "Old Town Scottsdale",
    photo: "oldtown",
    to: "/explore/city/scottsdale",
    text: "Restaurants, galleries and bars are all within walking distance, and the desert preserve is twenty minutes north. Weekend nights can be loud."
  },
  {
    name: "Downtown Phoenix",
    photo: "phoenix",
    to: "/explore/city/phoenix",
    text: "Light rail connects the museums, ballparks and concert halls, and reaches the airport by way of the free Sky Train. This is the place to stay if you would rather not rent a car."
  },
  {
    name: "Tucson",
    photo: "tucson",
    to: "/explore/city/tucson",
    text: "Both halves of Saguaro National Park, the Mission San Xavier and a remarkable number of good Mexican restaurants are within half an hour."
  },
  {
    name: "Sedona",
    photo: "sedona",
    to: "/things-to-do/day-trips#there-and-back-in-a-day",
    text: "Two nights give you a sunrise and a sunset on the rocks, when the day visitors have gone. Prices are high, and the Village of Oak Creek usually costs a little less."
  },
  {
    name: "Flagstaff",
    photo: "flagstaff",
    to: "/things-to-do/day-trips#north-with-a-night-away",
    text: "Pine forest at 7,000 feet, with a lively old downtown and the Grand Canyon 90 minutes away. Bring a jacket, even in June."
  }
];

export const EAT_GUIDE: PlaceGuideData = {
  slug: "eat-and-drink",
  name: "Eat and Drink",
  title: "Eat and Drink in Arizona",
  tagline: "Mesquite smoke, flour tortillas and a pizza worth the wait",
  metaDescription: "Where to eat in Arizona: all 19 restaurants in Michelin's first Southwest guide, Sonoran food in Tucson, dinners worth a drive, and the farms, breweries and wineries behind them.",
  answer: "The cooking that belongs to this place comes from Sonora, the Mexican state on the other side of the border. It means beef over mesquite coals, flour tortillas stretched almost thin enough to read through, and small, fierce chiltepin chiles. Phoenix has gathered most of the recent awards, Tucson has the deeper history, and a few of the best dinners in the state are a long drive from either.",
  groups: [
    {
      heading: "Where to eat in Phoenix",
      items: [
        {
          name: "Pizzeria Bianco",
          place: "Heritage Square, Phoenix",
          detail: "",
          tip: "No reservations and no takeout at Heritage Square. Closed Sundays.",
          destination: "Pizzeria Bianco, 623 E Adams St, Phoenix, AZ"
        },
        {
          name: "Bacanora",
          place: "Grand Avenue, Phoenix",
          detail: "René Andrade cooks almost everything over a wood fire in a very small room on Grand Avenue, the way it is done in Sonora. The James Beard Foundation named him Best Chef: Southwest in 2024, so the tables go quickly.",
          tip: "Reserve well ahead.",
          destination: "Bacanora, 1301 Grand Ave, Phoenix, AZ"
        },
        {
          name: "Lom Wong",
          place: "Roosevelt Row, Phoenix",
          detail: "Yotaka Martin cooks recipes from her family and from the towns where she learned them, and she runs the restaurant with her husband, Alex. She won the same Beard award a year after Andrade did, in 2025. Expect Thai dishes that you have not seen on a takeout menu.",
          tip: "Reserve ahead.",
          destination: "Lom Wong, 218 E Portland St, Phoenix, AZ"
        },
        {
          name: "The Fry Bread House",
          place: "Seventh Avenue, Phoenix",
          detail: "Cecelia Miller, a member of the Tohono O’odham Nation, opened this restaurant in 1992 with her mother’s recipe for fry bread. Order it folded around red chile beef, or with honey and powdered sugar if you have saved room. In 2012 it was honored by the James Beard Foundation as one of America’s Classics.",
          destination: "The Fry Bread House, 4545 N 7th Ave, Phoenix, AZ"
        },
        {
          name: "Durant’s",
          place: "Central Avenue, Phoenix",
          detail: "Regulars at this 1950 steakhouse come in from the parking lot through the kitchen, past the cooks, and into a dining room of red walls and red booths. New owners closed it for most of 2025 to restore it. They reopened that December and had the good sense to keep the back door.",
          tip: "Park behind the building and follow everyone else.",
          destination: "Durant's, 2611 N Central Ave, Phoenix, AZ"
        },
        {
          name: "Little Miss BBQ",
          place: "University Drive and Sunnyslope, Phoenix",
          detail: "Scott and Bekke Holmes spent years on the barbecue competition circuit before opening on University Drive in 2014. The brisket is smoked in the central Texas manner and sold until it is gone, which on a busy day is well before closing.",
          tip: "Lunch at University Drive, dinner at Sunnyslope. Go early at either.",
          destination: "Little Miss BBQ, 4301 E University Dr, Phoenix, AZ"
        },
        {
          name: "Matt’s Big Breakfast",
          place: "Downtown Phoenix",
          detail: "It began in 2004 as a tiny diner and has moved to larger quarters since, though the menu is still mostly eggs, thick bacon, griddle cakes and waffles. The wait on a weekend morning can be long, so come on a weekday or be there when the doors open.",
          tip: "Breakfast and lunch only.",
          destination: "Matt's Big Breakfast, 825 N 1st St, Phoenix, AZ"
        }
      ]
    },
    {
      heading: "Tucson and the Sonoran table",
      items: [
        {
          name: "El Charro Café",
          place: "Downtown Tucson",
          detail: "",
          destination: "El Charro Cafe, 311 N Court Ave, Tucson, AZ"
        },
        {
          name: "El Güero Canelo",
          place: "South 12th Avenue, Tucson",
          detail: "Daniel Contreras sold his first carne asada tacos from a cart on Tucson’s south side in 1993, but it was the Sonoran hot dog that made him known. A bacon-wrapped sausage goes into a soft roll with beans, tomato, onion, mustard, mayonnaise and jalapeño sauce. The James Beard Foundation named the restaurant one of America’s Classics in 2018, and it moved into a new building beside the original in November 2025.",
          tip: "The three Tucson restaurants were listed for sale in October 2026, so check before a special trip.",
          destination: "El Guero Canelo, 5201 S 12th Ave, Tucson, AZ"
        },
        {
          name: "Mi Nidito",
          place: "South Tucson",
          detail: "Ernesto and Alicia Lopez started with four tables in 1952. President Clinton came in February 1999 and let the kitchen decide, and the large plate it sent out has been on the menu ever since. The Lopez family sold the restaurant in 2024.",
          tip: "Expect a wait at dinner.",
          destination: "Mi Nidito, 1813 S 4th Ave, Tucson, AZ"
        },
        {
          name: "Barrio Bread",
          place: "East of downtown Tucson",
          detail: "Don Guerra bakes with White Sonora wheat, a grain that missionaries brought to this valley in the late 1600s and that had almost disappeared by the 1970s. He won the James Beard award for Outstanding Baker in 2022. The line forms before the doors open at nine.",
          tip: "Check which mornings it is open, and go early.",
          destination: "Barrio Bread, 18 S Eastbourne Ave, Tucson, AZ"
        },
        {
          name: "BATA",
          place: "Warehouse District, Tucson",
          detail: "Tyler Fenton built this restaurant around a hearth that burns live oak, and nearly everything on the short menu passes over it. Local ingredients such as tepary beans and White Sonora wheat appear throughout, which makes it a good place to taste where the city’s cooking is going.",
          destination: "BATA, 35 E Toole Ave, Tucson, AZ"
        }
      ]
    },
    {
      heading: "Dinners worth the drive",
      items: [
        {
          name: "The Turquoise Room",
          place: "La Posada, Winslow",
          detail: "",
          tip: "Reserve a table, and a room if you can.",
          destination: "The Turquoise Room, 305 E 2nd St, Winslow, AZ"
        },
        {
          name: "Kai",
          place: "Wild Horse Pass, south of Phoenix",
          detail: "Kai means seed in the Pima language, and the restaurant is on Gila River Indian Community land. The tasting menus draw on Akimel O’odham and Pee Posh ingredients, among them tepary beans grown in the community. It holds five stars from Forbes and five diamonds from AAA, and dinner takes most of an evening.",
          tip: "Dinner only, by reservation.",
          destination: "Kai Restaurant, 5594 W Wild Horse Pass Blvd, Phoenix, AZ"
        },
        {
          name: "elements",
          place: "Sanctuary Camelback, Paradise Valley",
          detail: "The dining room looks out from the north side of Camelback Mountain across Paradise Valley, and the view is at its best in the hour when the lights come on below. Ask for a table by the window when you book, and arrive 45 minutes before sunset.",
          destination: "Sanctuary Camelback Mountain, 5700 E McDonald Dr, Paradise Valley, AZ"
        },
        {
          name: "Elote Cafe",
          place: "Uptown Sedona",
          detail: "Jeff Smedstad named his restaurant for the dish everyone orders first, fire-roasted corn with chile, lime and cheese. The rest of the menu comes from years of travel through Mexico, with slow braises and complicated moles. It is one of the harder reservations in Sedona.",
          tip: "Dinner Tuesday through Saturday. Book as early as you can.",
          destination: "Elote Cafe, 350 Jordan Rd, Sedona, AZ"
        },
        {
          name: "FnB",
          place: "Old Town Scottsdale",
          detail: "Charleen Badman gives vegetables from Arizona farms the attention that other kitchens save for steak, which won her a James Beard award in 2019. Her partner, Pavle Milic, built the wine list around Arizona bottles long before many people took them seriously.",
          tip: "Dinner Tuesday through Saturday.",
          destination: "FnB Restaurant, 7125 E 5th Ave, Scottsdale, AZ"
        }
      ]
    },
    {
      heading: "Farms, beer and wine",
      items: [
        {
          name: "Queen Creek Olive Mill",
          place: "Queen Creek",
          detail: "Olives are grown, pressed and bottled at this working mill in the southeastern corner of the Valley. A 45-minute tour explains how the oil is made and how to tell a good one, and there are tables under the trees where you can have lunch afterward.",
          tip: "The shop and kitchen are closed Mondays.",
          destination: "Queen Creek Olive Mill, 25062 S Meridian Rd, Queen Creek, AZ"
        },
        {
          name: "Uptown Farmers Market",
          place: "North Central Phoenix",
          detail: "On Saturday mornings farmers, ranchers and bakers fill a large parking lot at Central Avenue and Bethany Home Road. In the cooler months there is a Wednesday market too. Citrus arrives in winter, and in late summer you may find prickly pear.",
          tip: "Saturdays from 8 a.m. in the cooler months, earlier in summer.",
          destination: "Uptown Farmers Market, 5757 N Central Ave, Phoenix, AZ"
        },
        {
          name: "Four Peaks on 8th Street",
          place: "Tempe",
          detail: "The brick building went up in 1892 as an ice plant and spent decades as a creamery before the brewery moved in during the 1990s. Order a Kilt Lifter, the amber ale that most people in Arizona have tried at least once, and take a look around the building while you wait for it.",
          destination: "Four Peaks Brewing Company, 1340 E 8th St, Tempe, AZ"
        },
        {
          name: "Arizona Wilderness Brewing",
          place: "Gilbert and Phoenix",
          detail: "Jonathan Buford owned a window-washing company before he and two partners opened this brewery in a Gilbert strip mall in 2013. Within months RateBeer had named it the best new brewery in the world. The downtown Phoenix beer garden is the easier one to reach without a car.",
          destination: "Arizona Wilderness DTPHX, 201 E Roosevelt St, Phoenix, AZ"
        },
        {
          name: "Page Springs Cellars",
          place: "Cornville, near Sedona",
          detail: "Eric Glomski’s winery sits beside Oak Creek, with a deck that looks over the vines. It makes an easy stop between Sedona and the tasting rooms in Old Town Cottonwood.",
          tip: "Reserve a table on weekends.",
          destination: "Page Springs Cellars, 1500 N Page Springs Rd, Cornville, AZ"
        },
        {
          name: "Willcox wine country",
          place: "Southeast of Tucson",
          detail: "About three-quarters of the grapes grown in Arizona come from the high grassland around Willcox, more than 4,000 feet above sea level. Several wineries keep tasting rooms in the old railroad town itself, and many of the bottles you will see on Phoenix wine lists begin here.",
          tip: "Opening days differ, so check before you drive.",
          destination: "Railroad Avenue, Willcox, AZ"
        }
      ]
    }
  ],
  intro: [
    "Tucson was the first city in the United States that UNESCO named a City of Gastronomy, in 2015, partly because people have been farming along the Santa Cruz River for more than 4,000 years. Tepary beans, White Sonora wheat, prickly pear and chiltepin are still grown or gathered nearby, and you will meet them on menus all over town.",
    "From January through April the better restaurants in Phoenix, Scottsdale and Sedona fill early, so make your reservations when you book your flights. In July and August some kitchens close for a few weeks, and it is wise to call."
  ],
  faqItems: [
    {
      question: "Which well-known restaurants have closed?",
      answer: "Many older guides still send people to places that are gone. The original Barrio Cafe on 16th Street closed in May 2024, Binkley’s closed the same year, House of Tricks in Tempe closed in 2022, and DeSoto Central Market in downtown Phoenix closed in 2018. Hana Japanese Eatery served its last meals in November 2026."
    },
    {
      question: "What is a Sonoran hot dog?",
      answer: "It is a hot dog wrapped in bacon and grilled, served in a soft split-top roll with pinto beans, tomato, onion, mustard, mayonnaise and a jalapeño salsa. It came to Tucson from Hermosillo, the capital of Sonora, and is usually served with a grilled yellow pepper on the side."
    },
    {
      question: "Did any Arizona restaurant win a Michelin star?",
      answer: "No. The first Michelin Guide Southwest, announced on August 26, 2026, gave its stars to restaurants in Las Vegas and Salt Lake City. Nineteen Arizona restaurants were included, seven of them with a Bib Gourmand."
    },
    {
      question: "Where is Arizona wine made?",
      answer: "There are three federally recognized wine regions: Sonoita, established in 1984, Willcox, in 2016, and the Verde Valley, in 2021. The Verde Valley is the easiest to combine with Sedona, while Sonoita and Willcox make a day or a weekend from Tucson."
    }
  ],
  relatedCategories: [
    "nightlife",
    "day-trips",
    "tours"
  ],
  heroImage: photoSrc('queencreek', 1920)
};

export const EAT_GUIDE_STORY: GuideStory = {
  features: {
    "Pizzeria Bianco": {
      photo: "bianco",
      body: [
        "Chris Bianco started in the back corner of a Phoenix grocery store in 1988 and moved in the 1990s to this 1929 machine shop on Heritage Square. In 2003 he became the first pizza maker to win a regional James Beard award for best chef, and people have been waiting for his tables ever since.",
        "The menu is short. The Rosa, with red onion, Parmigiano-Reggiano, rosemary and Arizona pistachios, is the pizza that visitors remember. Come for a late lunch on a weekday if you would rather not wait, or put your name in and walk around the old houses on the square."
      ]
    },
    "The Turquoise Room": {
      photo: "laposada",
      body: [
        "Winslow is about three and a half hours from Phoenix, and a surprising number of people drive there for dinner. The Turquoise Room is inside La Posada, the last of the great railroad hotels that Mary Colter designed for the Santa Fe line, and freight trains still pass outside the garden.",
        "Start with the signature soup, which arrives as two in one bowl, sweet corn on one side and spicy black bean on the other. It has been on the menu since the restaurant opened. Navajo-Churro lamb, from an old breed kept by Navajo families, is the other thing to look for, and staying the night means you can come back for breakfast."
      ]
    },
    "Queen Creek Olive Mill": {
      body: [
        "Olives grow well in the low desert, though few people thought to press them commercially until the Rea family planted here. They grow, press and bottle the oil on the property at the foot of the San Tan Mountains, and a 45-minute tour explains how it is done and how to tell a good oil from a poor one.",
        "There is a kitchen and a shop, and tables under the trees where you can stay for lunch. San Tan Mountain Regional Park is a short drive away, so a morning hike and an afternoon here make an easy day."
      ]
    },
    "El Charro Café": {
      photo: "elcharro",
      body: [
        "Monica Flin opened El Charro in 1922 and moved it more than once before settling into this house on Court Avenue, which her father had built of dark stone in the 1890s. The dish to order is carne seca, beef that is marinated and dried in the open air, then shredded and grilled with green chile, tomato and onion.",
        "The family tells a good story about the invention of the chimichanga here, which other restaurants dispute. Go for lunch, when you can combine it with the Presidio and the old adobe streets of Barrio Viejo, both close enough to walk."
      ]
    }
  },
  cards: {}
};

export const STAY_GUIDE: PlaceGuideData = {
  slug: "where-to-stay",
  name: "Where to Stay",
  title: "Where to Stay in Arizona",
  tagline: "Old railroad hotels, desert resorts and campgrounds with a view",
  metaDescription: "Where to stay in Arizona: which town to choose as a base, the resorts of Phoenix and Scottsdale, historic hotels such as La Posada and El Tovar, guest ranches, and state park campgrounds.",
  answer: "Arizona is larger than it looks on a map, and the most common mistake is to book one hotel and try to see everything from it. The Grand Canyon is three and a half hours from Phoenix and Bisbee is about the same distance the other way. Decide first which part of the state you have come for, and stay there.",
  groups: [
    {
      heading: "Resorts in Phoenix and Scottsdale",
      items: [
        {
          name: "Royal Palms",
          place: "Phoenix",
          detail: "",
          tip: "Alvadora Spa and the restaurant, T. Cook’s, are open to people who are not staying.",
          destination: "Royal Palms Resort and Spa, 5200 E Camelback Rd, Phoenix, AZ"
        },
        {
          name: "The Phoenician",
          place: "Scottsdale",
          detail: "This is resort life on a large scale, with pools stacked down the slope, a golf course and Camelback Mountain rising directly behind the rooms. It opened in 1988. Old Town Scottsdale is close enough for dinner.",
          destination: "The Phoenician, 6000 E Camelback Rd, Scottsdale, AZ"
        },
        {
          name: "Hotel Valley Ho",
          place: "Old Town Scottsdale",
          detail: "Edward Varney designed it in 1956, and Natalie Wood and Robert Wagner held their wedding reception here the following year. A room renovation finished in 2026 left the period character alone, and you can walk to the galleries and restaurants.",
          destination: "Hotel Valley Ho, 6850 E Main St, Scottsdale, AZ"
        },
        {
          name: "Arizona Biltmore",
          place: "Phoenix",
          detail: "People will tell you that Frank Lloyd Wright designed the Biltmore. The architect was Albert Chase McArthur, who had trained with him and brought him in as a consultant. It opened in February 1929 with walls of patterned concrete block that still look like nothing else in the city.",
          destination: "Arizona Biltmore, 2400 E Missouri Ave, Phoenix, AZ"
        },
        {
          name: "The Hermosa Inn",
          place: "Paradise Valley",
          detail: "Lon Megargee, a cowboy who became a painter, built this adobe house and studio in the 1930s and took in guests to pay for it. It is now a small, quiet inn, and the restaurant that bears his name is a pleasure on a cool evening when the fires are lit.",
          destination: "The Hermosa Inn, 5532 N Palo Cristi Rd, Paradise Valley, AZ"
        },
        {
          name: "Sanctuary Camelback Mountain",
          place: "Paradise Valley",
          detail: "Casitas climb the north slope of Camelback, looking away from the city and across Paradise Valley. The resort became independent again in 2026 and has a long renovation ahead, with work due to begin in summer 2027.",
          destination: "Sanctuary Camelback Mountain, 5700 E McDonald Dr, Paradise Valley, AZ"
        },
        {
          name: "The Wigwam",
          place: "Litchfield Park",
          detail: "Goodyear built a lodge here in 1918 for executives who came to inspect its cotton fields. It became a resort on Thanksgiving Day in 1929, when 24 guests were each given a horse along with their room key. Three golf courses surround it now, and it is a convenient base for the West Valley ballparks.",
          destination: "The Wigwam, 300 E Wigwam Blvd, Litchfield Park, AZ"
        }
      ]
    },
    {
      heading: "Old hotels with a story",
      items: [
        {
          name: "La Posada",
          place: "Winslow",
          detail: "",
          tip: "Book ahead, and ask for a room away from the tracks if trains keep you awake.",
          destination: "La Posada Hotel, 303 E 2nd St, Winslow, AZ"
        },
        {
          name: "El Tovar",
          place: "Grand Canyon South Rim",
          detail: "The Santa Fe Railway opened this log and stone hotel in January 1905, a few steps from the edge of the canyon. Reservations open 13 months ahead, and rooms for popular dates can go the same day. South Rim hotels closed for much of the fall of 2026 when the park’s water supply failed, and they reopened on November 20.",
          tip: "Check the park website for water restrictions before you travel.",
          destination: "El Tovar Hotel, Grand Canyon Village, AZ"
        },
        {
          name: "Hotel Congress",
          place: "Downtown Tucson",
          detail: "In January 1934 a fire drove guests out of the third floor, and firefighters were tipped to go back for some unusually heavy luggage. It belonged to John Dillinger’s gang, who were arrested around town within days. The rooms are simple and old-fashioned, and there is live music downstairs.",
          tip: "Light sleepers should ask for a room away from the club.",
          destination: "Hotel Congress, 311 E Congress St, Tucson, AZ"
        },
        {
          name: "Arizona Inn",
          place: "Tucson",
          detail: "Isabella Greenway, who later became Arizona’s first congresswoman, opened the inn in December 1930. She furnished it with pieces from a workshop she had founded to give work to veterans of the First World War. A Tucson group that includes the basketball coach Steve Kerr bought it in 2025 and is renovating it in stages while it stays open.",
          destination: "Arizona Inn, 2200 E Elm St, Tucson, AZ"
        },
        {
          name: "Copper Queen Hotel",
          place: "Bisbee",
          detail: "The mining company Phelps Dodge built the Copper Queen to impress visiting investors, and it opened in 1902 on a hill above Main Street. The balcony is a fine place to sit in the evening while the lights come on around the canyon.",
          destination: "Copper Queen Hotel, 11 Howell Ave, Bisbee, AZ"
        },
        {
          name: "Jerome Grand Hotel",
          place: "Jerome",
          detail: "This was the mining company’s hospital when it opened in 1927, the last and largest in a town that needed one. The original Otis elevator still carries guests, slowly, and the upper rooms look across the whole Verde Valley to the red rocks. Its restaurant, the Asylum, closed in July 2026.",
          destination: "Jerome Grand Hotel, 200 Hill St, Jerome, AZ"
        },
        {
          name: "Wigwam Motel",
          place: "Holbrook",
          detail: "Chester Lewis built 15 concrete tepees beside Route 66 in 1950, and his family still rents them by the night. Each has a bed and a bathroom, and old cars are parked out front. The Petrified Forest is half an hour away.",
          tip: "Reserve early for spring and summer.",
          destination: "Wigwam Motel, 811 W Hopi Dr, Holbrook, AZ"
        }
      ]
    },
    {
      heading: "Ranches and red rock",
      items: [
        {
          name: "The View Hotel",
          place: "Monument Valley",
          detail: "",
          tip: "Sunrise is the reason to stay. Set an alarm.",
          destination: "The View Hotel, Oljato-Monument Valley, AZ"
        },
        {
          name: "Rancho de los Caballeros",
          place: "Wickenburg",
          detail: "A guest ranch since 1948, about an hour northwest of Phoenix, with long rides into open desert in the morning and a golf course for those who would rather not. It used to close for the summer and now stays open all year.",
          destination: "Rancho de los Caballeros, 1551 S Vulture Mine Rd, Wickenburg, AZ"
        },
        {
          name: "Tanque Verde Ranch",
          place: "East of Tucson",
          detail: "Emilio Carrillo began ranching here in 1868, and guests have been coming for generations. The property borders Saguaro National Park, so the riding is through some of the thickest stands of saguaro in the state.",
          destination: "Tanque Verde Ranch, 14301 E Speedway Blvd, Tucson, AZ"
        },
        {
          name: "L’Auberge de Sedona",
          place: "Uptown Sedona",
          detail: "Cottages stand among sycamores on the bank of Oak Creek, a short walk below the shops of Uptown. It is expensive, and in the fall, when the leaves turn along the water, you can see why people pay it.",
          destination: "L'Auberge de Sedona, 301 L'Auberge Ln, Sedona, AZ"
        },
        {
          name: "Enchantment Resort",
          place: "Boynton Canyon, Sedona",
          detail: "The resort lies at the end of the road into Boynton Canyon, with red walls on three sides and a trail that starts near the gate. A 47 million dollar renovation of the whole property is due to be finished in March 2027.",
          tip: "Ask what is still under construction before you book for early 2027.",
          destination: "Enchantment Resort, 525 Boynton Canyon Rd, Sedona, AZ"
        }
      ]
    },
    {
      heading: "Campgrounds",
      items: [
        {
          name: "Lost Dutchman State Park",
          place: "Apache Junction",
          detail: "",
          tip: "State park sites can be reserved up to 365 days ahead.",
          destination: "Lost Dutchman State Park, 6109 N Apache Trl, Apache Junction, AZ"
        },
        {
          name: "Picacho Peak State Park",
          place: "Between Phoenix and Tucson",
          detail: "The peak stands alone beside Interstate 10, and the campground lies at its foot. After a wet winter the slopes can turn yellow with poppies in late February and March, though in a dry year there may be very few. Every site has electricity, but not water.",
          destination: "Picacho Peak State Park, Picacho, AZ"
        },
        {
          name: "Catalina State Park",
          place: "Oro Valley",
          detail: "There are 120 sites with water and electricity beneath the cliffs of Pusch Ridge, and trails leave directly from the park into the Santa Catalina Mountains. Tucson’s restaurants are half an hour away, which cannot be said of many campgrounds this good.",
          destination: "Catalina State Park, 11570 N Oracle Rd, Tucson, AZ"
        },
        {
          name: "Usery Mountain Regional Park",
          place: "Northeast Mesa",
          detail: "This county park has 73 sites with water and electricity on the edge of the Tonto National Forest. The Wind Cave Trail starts inside the park, and the Salt River is a few minutes farther up the road.",
          destination: "Usery Mountain Regional Park, 3939 N Usery Pass Rd, Mesa, AZ"
        },
        {
          name: "Dead Horse Ranch State Park",
          place: "Cottonwood",
          detail: "The Verde River runs along one side of the park, and Old Town Cottonwood is close by, with its tasting rooms and restaurants. Eight one-room log cabins are available if you would rather not bring a tent.",
          destination: "Dead Horse Ranch State Park, 675 Dead Horse Ranch Rd, Cottonwood, AZ"
        }
      ]
    }
  ],
  intro: [
    "Hotel prices in Phoenix and Scottsdale rise with the good weather. They are highest from January through April, and the weeks of the WM Phoenix Open and spring training are the most expensive of all. In summer the same resorts cut their rates sharply, because it is over 105 degrees most afternoons. Flagstaff and the Grand Canyon work the other way around.",
    "Look at the full price before you compare. Many Phoenix and Scottsdale resorts add a daily resort fee, often between 40 and 65 dollars, and some charge for parking as well."
  ],
  faqItems: [
    {
      question: "How far ahead should I book the Grand Canyon?",
      answer: "Hotels inside the park take reservations up to 13 months in advance, and rooms on the rim for spring and fall can be gone quickly. If they are full, keep checking for cancellations or stay in Tusayan, just outside the entrance. Grand Canyon Lodge on the North Rim was destroyed by fire in 2025 and has not been rebuilt."
    },
    {
      question: "Is Phantom Ranch open?",
      answer: "Not at the moment. A flash flood on August 29, 2026, closed Phantom Ranch and Bright Angel Campground at the bottom of the canyon. The ranch is expected to stay closed until at least January 31, 2027. Check with the National Park Service for the latest date."
    },
    {
      question: "Can I rent a house instead?",
      answer: "Yes. Arizona law allows short-term rentals, and cities can require a permit or license. Phoenix and Scottsdale both do, at $250 a year for each property. Ask the owner for the number, because a rental without one could be shut down before you arrive."
    },
    {
      question: "Can I camp for free near Sedona?",
      answer: "Only in certain places. Since the end of August 2026, camping in the national forest west of Sedona has been limited to eight designated areas with about 200 sites in all, and they fill early on weekends. Camping is also restricted in Oak Creek Canyon outside the campgrounds."
    }
  ],
  relatedCategories: [
    "day-trips",
    "spa-and-wellness",
    "outdoor-adventures"
  ],
  heroImage: photoSrc('biltmore', 1920)
};

export const STAY_GUIDE_STORY: GuideStory = {
  features: {
    "Royal Palms": {
      photo: "royalpalms",
      body: [
        "Delos Cooke, a New York financier, built this house in 1929 so that his wife, Florence, could escape northern winters that were hard on her health. Rows of tall palms still lead you in from Camelback Road, and the rooms are arranged around courtyards where the sound of the traffic disappears.",
        "It is smaller and quieter than the large resorts nearby, and Camelback Mountain fills the view behind it. January through April is the expensive season. By July the same room may cost far less, and you will have the pool nearly to yourself."
      ]
    },
    "La Posada": {
      photo: "laposada",
      body: [
        "Many people consider this Mary Colter’s masterpiece. She imagined it as the home of an old Spanish ranching family and designed everything to match, from the gardens down to the ashtrays. It opened in May 1930, just as the Depression took hold, and closed 27 years later. The railroad sold the furniture and used the building for offices.",
        "Allan Affeldt bought the hotel in 1997 and restored it with his wife, the painter Tina Mion, whose work now hangs in the halls. Trains still stop at the back door. It is a natural place to break a journey between the Grand Canyon and the Petrified Forest, and dinner alone is worth stopping for."
      ]
    },
    "The View Hotel": {
      photo: "monumentvalley",
      body: [
        "The only hotel inside Monument Valley Navajo Tribal Park opened in 2008, built low along the rim so that it hardly shows from below. It is owned and run by Navajo people, and every room has a balcony that faces the Mittens.",
        "Day visitors leave in the evening, and those who stay have the valley to themselves at the two best hours. In the morning, take the 17-mile loop road yourself or hire a Navajo guide, who can take you to places that are otherwise closed. The park is about five hours from Phoenix."
      ]
    },
    "Lost Dutchman State Park": {
      photo: "apachejunction",
      body: [
        "The campground is on the desert floor below the western face of the Superstition Mountains, a wall of rock that turns orange and then violet as the sun goes down. There are about 135 sites, half of them with water and electricity, and several trails begin at the edge of the campground.",
        "It is less than an hour from downtown Phoenix, so weekends from January to April are often booked months ahead. Try midweek, and look for cancellations. The Siphon Draw Trail has had a closure and detour, so ask at the entrance if you plan to climb toward the Flatiron."
      ]
    }
  },
  cards: {
    "The Phoenician": "phoenician",
    "Hotel Valley Ho": "valleyho",
    "El Tovar": "eltovar",
    "Picacho Peak State Park": "picacho",
    "Catalina State Park": "orovalley"
  }
};

