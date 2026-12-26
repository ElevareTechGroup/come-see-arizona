import type { PhotoKey } from './photos';

// Three-day trips. Checked in December 2026: recheck closures and opening days with the events.

export interface TripStop {
  time: string;
  name: string;
  text: string;
  /** address for the Google Maps directions link */
  destination: string;
}

export interface ItineraryDay {
  title: string;
  /** none when we have no photograph of the place */
  photo: PhotoKey | null;
  drive: string;
  body: string;
  stops: TripStop[];
}

export interface Itinerary {
  title: string;
  /** short name for lists */
  name: string;
  hero: PhotoKey;
  tagline: string;
  lead: string;
  facts: [string, string][];
  days: ItineraryDay[];
  notes: string[];
}

export const ITINERARIES: Record<string, Itinerary> = {
  "natural-wonders": {
    title: "Sedona, the Grand Canyon and Monument Valley",
    name: "Red rock and canyon country",
    hero: "mather",
    tagline: "Three days north from Phoenix, and the long way home",
    lead: "This loop goes north through Sedona to the Grand Canyon and then east to Monument Valley, so that you never drive the same road twice until the last day. It is a great deal of ground for three days. Keep the fourth morning for sunrise at Monument Valley and the five-hour drive back to Phoenix.",
    facts: [
      [
        "Driving",
        "About 11 hours in all, over four days"
      ],
      [
        "Best months",
        "April, May, September and October"
      ],
      [
        "Book first",
        "Your room at the Grand Canyon"
      ]
    ],
    days: [
      {
        title: "Sedona",
        photo: "cathedral",
        drive: "Phoenix to Sedona, about 2 hours",
        body: "Leave Phoenix early and you will be among the red rocks before lunch. The first stop is a short one, and it breaks up the drive at the right moment.",
        stops: [
          {
            time: "Morning",
            name: "Montezuma Castle",
            text: "The Sinagua people built this dwelling into a limestone cliff about 900 years ago. The path is level and shaded, an hour is plenty, and Sedona is another 35 minutes up the road.",
            destination: "Montezuma Castle National Monument, Camp Verde, AZ"
          },
          {
            time: "Midday",
            name: "Bell Rock Pathway",
            text: "Approach Sedona on Highway 179 and stop here before town. The path around Bell Rock and Courthouse Butte is mostly level, with the whole formation in view from the start, and you can walk as much or as little of it as you like.",
            destination: "Bell Rock Trailhead, Sedona, AZ"
          },
          {
            time: "Afternoon",
            name: "Chapel of the Holy Cross",
            text: "The chapel was finished in 1956, set between two red spires above the valley. The lot is small and the last visitors are admitted at 4:45, so do not leave it until the end of the day.",
            destination: "Chapel of the Holy Cross, 780 Chapel Rd, Sedona, AZ"
          },
          {
            time: "Sunset",
            name: "Airport Mesa",
            text: "From the overlook beside the airport road you can see nearly every formation that Sedona is known for, lit from the west. Parking costs a few dollars. Come an hour ahead, because everyone else has read the same advice.",
            destination: "Airport Mesa Overlook, Sedona, AZ"
          }
        ]
      },
      {
        title: "The Grand Canyon",
        photo: "hopi",
        drive: "Sedona to the South Rim, about 2 hours 30 minutes",
        body: "The road through Oak Creek Canyon is closed north of Slide Rock for much of 2027, so return to Interstate 17, go up through Flagstaff and take US 180 past the San Francisco Peaks. In winter, check that road for snow.",
        stops: [
          {
            time: "Late morning",
            name: "Mather Point",
            text: "Park at the visitor center and walk five minutes to the edge. Most people see the canyon for the first time from here. Turn left and follow the paved Rim Trail for a mile and the crowd falls away.",
            destination: "Grand Canyon Visitor Center, Grand Canyon Village, AZ"
          },
          {
            time: "Afternoon",
            name: "Ooh Aah Point",
            text: "The South Kaibab Trail drops to this ledge in nine tenths of a mile. The view opens in every direction, which is unusual for a trail this short. Climbing back takes about twice as long as going down, so carry water and turn around while you still feel strong.",
            destination: "South Kaibab Trailhead, Grand Canyon Village, AZ"
          },
          {
            time: "Sunset",
            name: "Hopi Point",
            text: "This overlook reaches farther into the canyon than its neighbors and sees both ends of it. You may drive there yourself in December, January and February. For the rest of the year you take the free shuttle, and the last hour before sunset is busy.",
            destination: "Hopi Point, Grand Canyon Village, AZ"
          },
          {
            time: "Evening",
            name: "Dinner at El Tovar",
            text: "The dining room of the 1905 hotel keeps its dark log walls and railroad-era murals. Reserve when you book your room. Arizona Room and the Bright Angel Lodge are simpler choices nearby.",
            destination: "El Tovar Hotel, Grand Canyon Village, AZ"
          }
        ]
      },
      {
        title: "Monument Valley",
        photo: "monumentvalley",
        drive: "South Rim to Monument Valley, about 4 hours",
        body: "Leave by eight. In winter the last cars are admitted to the valley’s loop road at 2:30 in the afternoon, and there is a good deal to see on the way.",
        stops: [
          {
            time: "Morning",
            name: "Desert View Watchtower",
            text: "The road east along the rim runs 23 miles to this stone tower, which Mary Colter finished in 1932 after studying ancient towers across the Southwest. Hopi artist Fred Kabotie painted the first floor above the entrance.",
            destination: "Desert View Watchtower, Grand Canyon, AZ"
          },
          {
            time: "Lunch",
            name: "Cameron Trading Post",
            text: "Traders have been in business here since 1916, beside the bridge over the Little Colorado River. The Navajo taco is large enough for two people. Leave time for the rugs and pottery.",
            destination: "Cameron Trading Post, Cameron, AZ"
          },
          {
            time: "Afternoon",
            name: "The valley loop",
            text: "Seventeen miles of dirt road pass among the buttes, with the Mittens at the beginning and John Ford’s Point along the way. A careful driver can manage it in an ordinary car when it is dry. A Navajo guide can take you farther.",
            destination: "Monument Valley Navajo Tribal Park, Oljato-Monument Valley, AZ"
          },
          {
            time: "Evening",
            name: "The View Hotel",
            text: "Stay inside the park if you can. Every room has a balcony facing the Mittens, and in the morning you can watch the sun come up behind them without leaving it.",
            destination: "The View Hotel, Oljato-Monument Valley, AZ"
          }
        ]
      }
    ],
    notes: [
      "Navajo Nation observes daylight saving time and the rest of Arizona does not, so from March to November Monument Valley is an hour ahead of the Grand Canyon.",
      "The America the Beautiful pass covers the Grand Canyon and Montezuma Castle. It is not accepted at Monument Valley, which belongs to the Navajo Nation and charges its own fee."
    ]
  },
  "arts-and-culture": {
    title: "Museums, Missions and Frank Lloyd Wright",
    name: "Art and history",
    hero: "sanxavier",
    tagline: "Phoenix, Scottsdale and Tucson in three unhurried days",
    lead: "Arizona’s best museums explain the land you are driving through, so it is worth seeing them early in a trip. Travel between Wednesday and Sunday if you can, since several of these places close on Mondays and Tuesdays. Thursday is the ideal evening for Scottsdale.",
    facts: [
      [
        "Driving",
        "About 2 hours each way between Phoenix and Tucson"
      ],
      [
        "Best days",
        "Wednesday through Sunday"
      ],
      [
        "Book first",
        "A tour of Taliesin West"
      ]
    ],
    days: [
      {
        title: "Phoenix",
        photo: "heard",
        drive: "Central Avenue, much of it by light rail",
        body: "The two principal museums stand within a mile of each other on Central Avenue, and a light rail line connects them with downtown. You will not need the car until evening, if at all.",
        stops: [
          {
            time: "Morning",
            name: "Heard Museum",
            text: "Begin with Native Arizona. Historic pottery and katsina dolls are shown beside work by living artists, and the exhibition on Indian boarding schools is one that people remember for years. Give it a full morning.",
            destination: "Heard Museum, 2301 N Central Ave, Phoenix, AZ"
          },
          {
            time: "Lunch",
            name: "The Fry Bread House",
            text: "Cecelia Miller’s restaurant on Seventh Avenue is a five-minute drive away and serves Tohono O’odham cooking, with fry bread folded around red or green chile.",
            destination: "The Fry Bread House, 4545 N 7th Ave, Phoenix, AZ"
          },
          {
            time: "Afternoon",
            name: "Phoenix Art Museum",
            text: "Find Yayoi Kusama’s firefly room first, before there is a line, and then work back through the American West and the fashion galleries. It closes on Mondays and Tuesdays and is pay what you wish on Wednesdays from 3 to 8.",
            destination: "Phoenix Art Museum, 1625 N Central Ave, Phoenix, AZ"
          },
          {
            time: "Evening",
            name: "Roosevelt Row",
            text: "Murals cover much of the district, and you can see a good number of them on the walk to dinner. Lom Wong serves the family recipes of Yotaka Martin, who won a James Beard award in 2025.",
            destination: "Roosevelt Row Arts District, Phoenix, AZ"
          }
        ]
      },
      {
        title: "Scottsdale",
        photo: "taliesin",
        drive: "Phoenix to north Scottsdale, about 35 minutes",
        body: "Start in the desert at Frank Lloyd Wright’s winter home, then come down to Old Town for the afternoon and evening. On a Thursday the galleries and two of the museums stay open late.",
        stops: [
          {
            time: "Morning",
            name: "Taliesin West",
            text: "Wright began building here in 1937 and never really stopped. Tours are the only way in, and the morning ones have the best light in the drafting studio.",
            destination: "Taliesin West, 12621 N Frank Lloyd Wright Blvd, Scottsdale, AZ"
          },
          {
            time: "Midday",
            name: "Cosanti",
            text: "Paolo Soleri’s earth-cast domes in Paradise Valley are part workshop and part sculpture, and the gallery sells the bronze bells that are still made here. Guided tours run on Monday, Wednesday and Friday mornings.",
            destination: "Cosanti, 6433 E Doubletree Ranch Rd, Paradise Valley, AZ"
          },
          {
            time: "Afternoon",
            name: "Two museums in Old Town",
            text: "SMoCA shows changing contemporary work in a converted movie theater. Western Spirit, a few blocks away, treats the art and history of the West seriously, and added a new wing in March 2026.",
            destination: "Scottsdale Museum of Contemporary Art, Scottsdale, AZ"
          },
          {
            time: "Evening",
            name: "ArtWalk and dinner at FnB",
            text: "Galleries on Main Street and Marshall Way stay open on Thursday evenings. FnB is a short walk away and serves dinner Tuesday through Saturday. Reserve well ahead for both the day and the hour you want.",
            destination: "FnB Restaurant, 7125 E 5th Ave, Scottsdale, AZ"
          }
        ]
      },
      {
        title: "Tucson",
        photo: "convent",
        drive: "Phoenix to Tucson, about 1 hour 45 minutes",
        body: "Tucson was a Spanish town before Phoenix existed, and its oldest places are the reason to come. Leave by seven so that you reach the mission while the plaza is quiet.",
        stops: [
          {
            time: "Morning",
            name: "Mission San Xavier del Bac",
            text: "The church was finished in 1797 and is still the parish church of the Tohono O’odham community around it. Let your eyes adjust to the interior, where every surface is painted or carved.",
            destination: "Mission San Xavier del Bac, 1950 W San Xavier Rd, Tucson, AZ"
          },
          {
            time: "Midday",
            name: "Arizona-Sonora Desert Museum",
            text: "Most of this museum is outdoors, along two miles of desert path past animals and plants that belong to the region. In the cooler months hawks and owls fly free just above the audience. Check the day’s schedule for the time.",
            destination: "Arizona-Sonora Desert Museum, 2021 N Kinney Rd, Tucson, AZ"
          },
          {
            time: "Afternoon",
            name: "Barrio Viejo",
            text: "The old adobe streets south of downtown are painted in deep blues, ochres and reds. Walk Convent Avenue and Meyer Avenue, and remember that people live behind the doors you are photographing.",
            destination: "Convent Ave and W Simpson St, Tucson, AZ"
          },
          {
            time: "Evening",
            name: "El Charro Café",
            text: "Finish in the 1890s house on Court Avenue where the same family has been cooking for generations. The carne seca is the dish to order. If you have energy left, Hotel Congress has live music most nights.",
            destination: "El Charro Cafe, 311 N Court Ave, Tucson, AZ"
          }
        ]
      }
    ],
    notes: [
      "Photography is welcome at San Xavier outside of services, but dress as you would for any church.",
      "With an extra day, stop at Arcosanti on the way to Flagstaff and visit the Museum of Northern Arizona, which is the best introduction to the Colorado Plateau."
    ]
  },
  "arizona-dining": {
    title: "Three Days of Eating in Phoenix and Tucson",
    name: "Food",
    hero: "queencreek",
    tagline: "Wood smoke, fry bread and the bakery worth getting up for",
    lead: "Two cities, about two hours apart, eat very differently. Phoenix has the chefs who have been winning national awards, and Tucson has been cooking the food of Sonora since before there was a border. Come hungry on a Thursday and go home on Saturday night.",
    facts: [
      [
        "Driving",
        "About 2 hours, on the second day"
      ],
      [
        "Best days",
        "Thursday through Saturday"
      ],
      [
        "Book first",
        "Bacanora or Lom Wong"
      ]
    ],
    days: [
      {
        title: "Phoenix",
        photo: "bianco",
        drive: "All within about 5 miles of downtown",
        body: "The restaurants that made Phoenix’s reputation are small and close together. Eat lightly at each stop and you can manage four of them.",
        stops: [
          {
            time: "Breakfast",
            name: "Matt’s Big Breakfast",
            text: "Eggs, thick bacon and a waffle, done properly. On a weekday you may walk straight in.",
            destination: "Matt's Big Breakfast, 825 N 1st St, Phoenix, AZ"
          },
          {
            time: "Lunch",
            name: "The Fry Bread House",
            text: "Share one folded around red chile beef, and another with honey for dessert. It was the first Native American restaurant to be named one of America’s Classics by the James Beard Foundation.",
            destination: "The Fry Bread House, 4545 N 7th Ave, Phoenix, AZ"
          },
          {
            time: "Afternoon",
            name: "Pizzeria Bianco",
            text: "Three o’clock is the time to come, after lunch and before the evening wait. Order a Rosa, with red onion, rosemary and Arizona pistachios, and walk around Heritage Square afterward.",
            destination: "Pizzeria Bianco, 623 E Adams St, Phoenix, AZ"
          },
          {
            time: "Dinner",
            name: "Bacanora",
            text: "René Andrade cooks Sonoran food over a wood fire on Grand Avenue. If you cannot get a table, his taqueria, Huarachis, is on Central Avenue downtown.",
            destination: "Bacanora, 1301 Grand Ave, Phoenix, AZ"
          }
        ]
      },
      {
        title: "South to Tucson",
        photo: "tucson",
        drive: "Queen Creek to Tucson, about 1 hour 45 minutes",
        body: "Go by way of Queen Creek, which adds a little to the drive and gives you a farm in the middle of it. The mill is closed on Mondays.",
        stops: [
          {
            time: "Morning",
            name: "Queen Creek Olive Mill",
            text: "Take the 45-minute tour to learn how the oil is pressed, taste a few side by side, and have an early lunch under the trees.",
            destination: "Queen Creek Olive Mill, 25062 S Meridian Rd, Queen Creek, AZ"
          },
          {
            time: "Afternoon",
            name: "El Güero Canelo",
            text: "You are here for one thing, the Sonoran hot dog, wrapped in bacon and served in a soft roll with beans, tomato and jalapeño sauce. The original location is on South 12th Avenue. It was listed for sale in October 2026, so check that it is open.",
            destination: "El Guero Canelo, 5201 S 12th Ave, Tucson, AZ"
          },
          {
            time: "Evening",
            name: "Mi Nidito",
            text: "South Fourth Avenue has been the center of Mexican food in Tucson for generations. At Mi Nidito, order the President’s Plate, which is a version of what the kitchen sent out to Bill Clinton in 1999.",
            destination: "Mi Nidito, 1813 S 4th Ave, Tucson, AZ"
          }
        ]
      },
      {
        title: "Tucson’s old crops",
        photo: "convent",
        drive: "All within a few miles of downtown",
        body: "UNESCO named Tucson a City of Gastronomy in 2015 because of what grows here as much as what is cooked. Spend the last day following the wheat and the beans.",
        stops: [
          {
            time: "Nine o’clock",
            name: "Barrio Bread",
            text: "Don Guerra bakes with White Sonora wheat, which came north with the missionaries. The line begins before the doors open, and the bread is worth it.",
            destination: "Barrio Bread, 18 S Eastbourne Ave, Tucson, AZ"
          },
          {
            time: "Late morning",
            name: "Mission Garden",
            text: "At the foot of Sentinel Peak, volunteers grow the crops of every people who have farmed this ground, from ancient corn to Spanish fruit trees. Entry is by donation, and it closes early in the afternoon.",
            destination: "Mission Garden, 946 W Mission Ln, Tucson, AZ"
          },
          {
            time: "Lunch",
            name: "El Charro Café",
            text: "Order the carne seca, which is marinated, dried, shredded and grilled. Monica Flin opened the restaurant in 1922.",
            destination: "El Charro Cafe, 311 N Court Ave, Tucson, AZ"
          },
          {
            time: "Dinner",
            name: "BATA",
            text: "Nearly everything here passes over a live oak fire. Heritage wheat and tepary beans turn up on the menu, so you finish the day eating what you saw growing in the morning.",
            destination: "BATA, 35 E Toole Ave, Tucson, AZ"
          }
        ]
      }
    ],
    notes: [
      "If wine interests you more than a third day in town, drive an hour and a half east to Willcox, where about three-quarters of Arizona’s wine grapes are grown.",
      "Restaurants change their days often, particularly in July and August. Confirm each one the week you travel."
    ]
  },
  "golf-paradise": {
    title: "Three Days of Desert Golf",
    name: "Golf",
    hero: "mccormick",
    tagline: "Four public courses, and what to do when the round is over",
    lead: "All of these courses take public tee times, and all of them are in or near Scottsdale, so you can keep one hotel for the whole trip. January through April has the best weather and the highest prices. In summer the same rounds cost far less if you can be on the first tee by six.",
    facts: [
      [
        "Driving",
        "Never more than 45 minutes"
      ],
      [
        "Best months",
        "November, and January through April"
      ],
      [
        "Book first",
        "The Stadium Course"
      ]
    ],
    days: [
      {
        title: "Warm up, then Old Town",
        photo: "papago",
        drive: "10 minutes from the airport",
        body: "Start with a course that forgives you. Papago is close enough to the airport to play on the day you land.",
        stops: [
          {
            time: "Morning",
            name: "Papago Golf Club",
            text: "Phoenix’s municipal course opened in 1963 among red sandstone buttes, with wide fairways and very little cactus to punish a slice. It is also the cheapest round of the trip.",
            destination: "Papago Golf Club, 5595 E Karsten Way, Phoenix, AZ"
          },
          {
            time: "Afternoon",
            name: "Hole-in-the-Rock",
            text: "The trail is in the same park and takes ten minutes. Sunset from the opening is popular for good reason.",
            destination: "Hole in the Rock Trailhead, Phoenix, AZ"
          },
          {
            time: "Evening",
            name: "Old Town Scottsdale",
            text: "Walk to dinner from almost any hotel in Old Town. Citizen Public House has been a dependable choice since 2011.",
            destination: "Citizen Public House, 7111 E 5th Ave, Scottsdale, AZ"
          }
        ]
      },
      {
        title: "The Stadium Course",
        photo: "mcdowell",
        drive: "Old Town to TPC Scottsdale, about 25 minutes",
        body: "Anyone who watches the WM Phoenix Open will know the last few holes. Tournament week in 2027 is February 8 to 14, and the course is unavailable for some time around it.",
        stops: [
          {
            time: "Morning",
            name: "TPC Scottsdale",
            text: "Tom Weiskopf and Jay Morrish designed the Stadium Course for the tournament. The 16th is a short par 3 that turns into an arena each February. Without the grandstands it is only a pretty hole in the desert, and your heart will beat faster anyway.",
            destination: "TPC Scottsdale, 17020 N Hayden Rd, Scottsdale, AZ"
          },
          {
            time: "Afternoon",
            name: "The Champions Course, or a rest",
            text: "The second course at TPC opened in 2007 and costs less. If one round is enough, the Gateway Trailhead of the McDowell Sonoran Preserve is a short drive away.",
            destination: "Gateway Trailhead, 18333 N Thompson Peak Pkwy, Scottsdale, AZ"
          },
          {
            time: "Evening",
            name: "Dinner at FnB",
            text: "Vegetables from Arizona farms and a long list of Arizona wine. Dinner is served Tuesday through Saturday, and you should reserve.",
            destination: "FnB Restaurant, 7125 E 5th Ave, Scottsdale, AZ"
          }
        ]
      },
      {
        title: "Boulders and open desert",
        photo: "pinnacle",
        drive: "Old Town to Troon North, about 35 minutes",
        body: "The last day belongs to the desert courses. Play one in the morning, and a second in the afternoon only if the days are long.",
        stops: [
          {
            time: "Morning",
            name: "Troon North",
            text: "The Monument course opened in 1990 and set the style for north Scottsdale, with narrow green fairways running between granite boulders. The third hole has one the size of a house in the middle of it.",
            destination: "Troon North Golf Club, 10320 E Dynamite Blvd, Scottsdale, AZ"
          },
          {
            time: "Afternoon",
            name: "We-Ko-Pa",
            text: "On Fort McDowell Yavapai land there are no houses beside the fairways at all. Bill Coore and Ben Crenshaw designed the Saguaro course, which Golfweek ranked first among Arizona’s public courses in 2026, and Scott Miller designed Cholla.",
            destination: "We-Ko-Pa Golf Club, 18200 E Toh Vee Cir, Fort McDowell, AZ"
          },
          {
            time: "Evening",
            name: "elements",
            text: "Finish with the view from the north side of Camelback Mountain, looking over Paradise Valley as the lights come on.",
            destination: "Sanctuary Camelback Mountain, 5700 E McDonald Dr, Paradise Valley, AZ"
          }
        ]
      }
    ],
    notes: [
      "Most desert courses close for two or three weeks in September or October to plant winter grass. Call before you book a fall trip.",
      "Traveling with someone who does not play? The Short Course at Mountain Shadows, with 18 par 3 holes beneath Camelback Mountain, is a pleasant way to include them."
    ]
  },
  "family-fun": {
    title: "Three Days in Arizona With Kids",
    name: "Family trip",
    hero: "goldfield",
    tagline: "Animals, trains and a ghost town, with somewhere cool to be by noon",
    lead: "Do one big thing a day, early, and leave the afternoon loose. Everything here is close to Phoenix except the last day, which goes north into the Verde Valley. In summer, reverse the plan and spend the middle of each day in water or air conditioning.",
    facts: [
      [
        "Driving",
        "Up to 3 hours, on the third day"
      ],
      [
        "Best months",
        "October through April"
      ],
      [
        "Book first",
        "Nothing on days one and two"
      ]
    ],
    days: [
      {
        title: "The zoo and the science center",
        photo: "zoo",
        drive: "All within 15 minutes of downtown Phoenix",
        body: "Papago Park has enough to fill a day without moving the car very far. Be at the zoo when it opens, while the animals are still active.",
        stops: [
          {
            time: "Morning",
            name: "Phoenix Zoo",
            text: "Ask to see the Arabian oryx. The species disappeared from the wild in 1972, and a herd bred at this zoo helped bring it back. Three hours is enough for most families.",
            destination: "Phoenix Zoo, 455 N Galvin Pkwy, Phoenix, AZ"
          },
          {
            time: "Midday",
            name: "Hole-in-the-Rock",
            text: "The climb is short and a little steep, which children think is the point of it. Skip it when it is hot.",
            destination: "Hole in the Rock Trailhead, Phoenix, AZ"
          },
          {
            time: "Afternoon",
            name: "Arizona Science Center",
            text: "Several floors of things to push, climb and take apart downtown, with a planetarium for a rest. It closes on most Mondays.",
            destination: "Arizona Science Center, 600 E Washington St, Phoenix, AZ"
          }
        ]
      },
      {
        title: "Trains, sharks and butterflies",
        photo: "odysea",
        drive: "All in Scottsdale",
        body: "Scottsdale has a miniature railroad that has been carrying children around a city park for half a century. Start there and be indoors by lunchtime.",
        stops: [
          {
            time: "Morning",
            name: "McCormick-Stillman Railroad Park",
            text: "The park itself is free, and a ride on the small train or the carousel costs three dollars. There are playgrounds, a model railroad building and shade.",
            destination: "McCormick-Stillman Railroad Park, 7301 E Indian Bend Rd, Scottsdale, AZ"
          },
          {
            time: "Midday",
            name: "Butterfly Wonderland",
            text: "Thousands of butterflies fly free in a warm glass conservatory. Wear something bright and stand still, and one will probably land on you.",
            destination: "Butterfly Wonderland, 9500 E Via de Ventura, Scottsdale, AZ"
          },
          {
            time: "Afternoon",
            name: "OdySea Aquarium",
            text: "It shares a parking lot with the butterflies. In one theater the seats turn slowly past a series of large tanks, which tired parents will appreciate as much as anyone.",
            destination: "OdySea Aquarium, 9500 E Via de Ventura, Scottsdale, AZ"
          }
        ]
      },
      {
        title: "Tigers and a cliff dwelling",
        photo: "montezuma",
        drive: "Phoenix to Camp Verde, about 1 hour 30 minutes each way",
        body: "It is cooler in the Verde Valley, and the two stops are only 15 minutes apart. If the drive sounds like too much, go east to Goldfield Ghost Town instead, for the train, the mine tour and the wooden sidewalks.",
        stops: [
          {
            time: "Morning",
            name: "Out of Africa Wildlife Park",
            text: "An open vehicle takes you among giraffes and zebras, and the keepers play with tigers in a pool. Check the show time as soon as you arrive. The park reopened after flooding in July 2026.",
            destination: "Out of Africa Wildlife Park, 3505 W State Route 260, Camp Verde, AZ"
          },
          {
            time: "Afternoon",
            name: "Montezuma Castle",
            text: "The path is short and flat, and at the end of it is a five-story house in a cliff. Children under 16 are admitted free.",
            destination: "Montezuma Castle National Monument, Camp Verde, AZ"
          },
          {
            time: "Evening",
            name: "Home by dark, or on to Sedona",
            text: "Sedona is 35 minutes farther. If you stay the night, take the easy path at Bell Rock in the morning.",
            destination: "Bell Rock Trailhead, Sedona, AZ"
          }
        ]
      }
    ],
    notes: [
      "Carry more water than you think you need and keep some in the car. A closed car heats up dangerously within minutes, even in spring.",
      "If you have a fourth day in the fall or winter, the Grand Canyon Railway leaves Williams in the morning and has you back by late afternoon. Reserve ahead."
    ]
  },
  "old-west-history": {
    title: "Tombstone, Bisbee and Apache Country",
    name: "Old West",
    hero: "bisbeenight",
    tagline: "Three days in the southeastern corner of the state",
    lead: "The southeastern corner of Arizona is where most of the stories happened. This loop starts with the famous gunfight, goes underground in a copper town, and finishes in the mountains where the Chiricahua Apache held out against the army for a generation. The last day is the one people talk about afterward.",
    facts: [
      [
        "Driving",
        "About 9 hours over three days"
      ],
      [
        "Best months",
        "October through April"
      ],
      [
        "Book first",
        "The Queen Mine Tour"
      ]
    ],
    days: [
      {
        title: "Tombstone",
        photo: "tombstone",
        drive: "Phoenix to Tombstone, about 3 hours",
        body: "The town has been telling its own story for more than a century, and it is better to enjoy that than to resist it. Go to the courthouse for the facts.",
        stops: [
          {
            time: "Midday",
            name: "The gunfight",
            text: "The shooting on October 26, 1881, lasted about 30 seconds. Actors repeat it every day beside the O.K. Corral, although the real one happened in a narrow lot down the street.",
            destination: "O.K. Corral, 326 E Allen St, Tombstone, AZ"
          },
          {
            time: "Afternoon",
            name: "Tombstone Courthouse",
            text: "The 1882 courthouse is now a state park with a careful museum on the town’s real history, including its lawmen, its silver and its feuds. A reconstructed gallows stands in the yard.",
            destination: "Tombstone Courthouse State Historic Park, 223 E Toughnut St, Tombstone, AZ"
          },
          {
            time: "Late afternoon",
            name: "Bird Cage Theatre",
            text: "It opened in December 1881 as a theater, saloon and gambling hall, then closed and was left largely as it stood. The bullet holes are in the walls and ceiling.",
            destination: "Bird Cage Theatre, 535 E Allen St, Tombstone, AZ"
          },
          {
            time: "Evening",
            name: "On to Bisbee",
            text: "Bisbee is 30 minutes farther and a better place to spend two nights. The Copper Queen Hotel has been open since 1902.",
            destination: "Copper Queen Hotel, 11 Howell Ave, Bisbee, AZ"
          }
        ]
      },
      {
        title: "Bisbee",
        photo: "bisbee",
        drive: "You can leave the car parked",
        body: "Copper made this one of the richest towns in the territory. The mines closed in the 1970s, artists bought the empty houses, and nowhere else in Arizona looks quite like it.",
        stops: [
          {
            time: "Morning",
            name: "Queen Mine Tour",
            text: "You put on a hard hat and lamp and ride a small train into the mountain, usually with a retired miner as your guide. It is 47 degrees inside all year. Tours last a little over an hour and often sell out.",
            destination: "Queen Mine Tours, 478 N Dart Rd, Bisbee, AZ"
          },
          {
            time: "Midday",
            name: "Bisbee Mining and Historical Museum",
            text: "The museum occupies the mining company’s old headquarters and explains how a mile-high canyon became a city, and what happened to the strikers who were forced out in 1917.",
            destination: "Bisbee Mining and Historical Museum, 5 Copper Queen Plaza, Bisbee, AZ"
          },
          {
            time: "Afternoon",
            name: "The stairs",
            text: "Concrete staircases climb between the houses all over the old town. Follow a few of them with no plan, and stop at the galleries on Main Street on the way down.",
            destination: "Main St, Bisbee, AZ"
          },
          {
            time: "Evening",
            name: "The Lavender Pit at dusk",
            text: "The great open pit is just south of town beside the highway, and it is worth five minutes when the light is low and the terraces turn purple and rust.",
            destination: "Lavender Pit Mine Overlook, Bisbee, AZ"
          }
        ]
      },
      {
        title: "The Chiricahuas and Fort Bowie",
        photo: null,
        drive: "Bisbee to the Chiricahuas, about 1 hour 45 minutes, then about 3 hours to Phoenix",
        body: "Leave Bisbee early, with a full tank and a packed lunch, because there is very little along this road except ranch land and mountains. The Chiricahua Apache knew every canyon here. Under Cochise, and later Geronimo, small bands used these mountains to hold off the United States Army for a quarter of a century.",
        stops: [
          {
            time: "Morning",
            name: "Chiricahua National Park",
            text: "Eroded volcanic rock stands here in thousands of columns, some of them balanced improbably. An eight-mile road climbs to Massai Point, and the 3.3-mile Echo Canyon Loop goes down among the rocks. It was made a national park on October 20, 2026.",
            destination: "Chiricahua National Park, Willcox, AZ"
          },
          {
            time: "Afternoon",
            name: "Fort Bowie",
            text: "No road leads to the fort. You walk a mile and a half, past the stage station ruins, a small cemetery and the spring that the Apache and the army fought over. The conflict that began near here in 1861 lasted until Geronimo surrendered in 1886.",
            destination: "Fort Bowie National Historic Site, Bowie, AZ"
          },
          {
            time: "Late afternoon",
            name: "Willcox",
            text: "The old railroad town is now the center of Arizona’s wine country, with tasting rooms on Railroad Avenue. If you have a driver, stop here before the long run home.",
            destination: "Railroad Avenue, Willcox, AZ"
          }
        ]
      }
    ],
    notes: [
      "The Fort Bowie visitor center has been open Friday through Monday. The trail and the ruins are open every day.",
      "With more time, go north for Prescott’s Whiskey Row and the hillside mining town of Jerome, which make a good weekend of their own."
    ]
  }
};
