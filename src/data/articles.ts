import type { PhotoKey } from './photos';

// Magazine articles. Checked in December 2026: recheck hours, prices and closures with the events.

export interface ArticleStop {
  name: string;
  place: string;
  text: string;
  /** address for the Google Maps directions link */
  destination: string;
  /** page on this site with more about the place */
  to?: string;
}

export interface Story {
  title: string;
  /** short name for breadcrumbs and lists */
  name: string;
  hero: PhotoKey;
  tagline: string;
  lead: string;
  facts: [string, string][];
  /** photo is null when we have no photograph of the place */
  sections: { heading: string; photo: PhotoKey | null; body: string[] }[];
  stopsHeading: string;
  stops: ArticleStop[];
  notes: string[];
}

export interface Article extends Story {
  category: string;
  related: string[];
}

export const ARTICLES: Record<string, Article> = {
  'ancient-civilizations-southwest': {
    title: "Ruins and Cliff Dwellings of Ancient Arizona",
    name: "Ancient Arizona",
    category: "History",
    hero: "montezuma",
    tagline: "Five places where people built to last, and how to visit them",
    lead: "People were farming, trading and building in Arizona long before Europeans arrived, and some of what they made is still standing. The five places below can all be reached by an ordinary car. Three are in or near the Verde Valley and Flagstaff, one is an hour south of Phoenix, and the finest is on the Navajo Nation, a long drive that repays the effort.",
    facts: [
      [
        "Closest to Phoenix",
        "Casa Grande Ruins, about 1 hour"
      ],
      [
        "Easiest to combine",
        "Montezuma Castle and Tuzigoot"
      ],
      [
        "Worth a night away",
        "Canyon de Chelly"
      ]
    ],
    sections: [
      {
        heading: "A house in a cliff",
        photo: "tuzigoot",
        body: [
          "Montezuma Castle has nothing to do with Montezuma. Settlers gave it the name in the 1860s, assuming that anything so accomplished must be Aztec. It was built by the Sinagua, farmers who lived along Beaver Creek between about 1100 and 1425, and it holds 20 rooms on five levels in an alcove high above the water. Nobody has been allowed inside since 1951, so you look up at it from a short paved path under the sycamores.",
          "Half an hour away, Tuzigoot takes the opposite approach. Its builders covered a hilltop above the Verde River with about 110 rooms, and here you can walk among the walls and step into one of them. The same ticket covers both monuments for a week, and together they make an unhurried morning on the way to Sedona."
        ]
      },
      {
        heading: "The great house at Coolidge",
        photo: "casagranderuins",
        body: [
          "The Ancestral Sonoran Desert People dug hundreds of miles of canals by hand and grew cotton, corn and squash in country that gets very little rain. About 1350, near the end of their time here, they raised a building four stories high out of layered desert earth. A century later it had been abandoned. Archaeologists still do not agree on what it was for.",
          "In 1892 it became the first archaeological site in the country to be protected by the federal government, and the tall steel roof that shelters it has been a landmark in its own right since 1932. Admission is free. Go in the morning, when the low light brings out the texture of the walls, and allow about an hour."
        ]
      },
      {
        heading: "Red walls on the Colorado Plateau",
        photo: "wupatki",
        body: [
          "Some 900 years ago a volcano erupted northeast of what is now Flagstaff and buried the surrounding country in cinders. Within a few generations people had gathered a short distance to the north, at Wupatki, and built with slabs of red sandstone. The largest pueblo has more than 100 rooms and stands beside a ball court and a vent in the ground that breathes air in or out as the weather changes.",
          "One loop road joins Wupatki to Sunset Crater, the volcano itself. Drive it late in the afternoon, when the walls turn a deep red against the Painted Desert, and stop at Wukoki, a small tower on its own outcrop that many visitors pass by."
        ]
      },
      {
        heading: "Canyon de Chelly",
        photo: null,
        body: [
          "People have lived in this canyon for nearly 5,000 years, and Navajo families still farm and graze sheep on its floor. The cliffs that shelter them also shelter pueblos built by those who came before. Two paved rim drives with ten overlooks are open all year and cost nothing. Save the south rim for the end of the day, because it finishes above Spider Rock, a pair of sandstone spires rising more than 700 feet from the bottom.",
          "To go down into the canyon you need a permit and an authorized Navajo guide, and that is the way to see it, since you will hear whose land you are crossing. The one exception is the White House Trail, which you may walk on your own when it is open. Check with the park first, because it can be limited to certain months. Stay in Chinle for a night if you can. The drive from Phoenix takes more than five hours."
        ]
      }
    ],
    stopsHeading: "Where to go",
    stops: [
      {
        name: "Montezuma Castle",
        place: "Camp Verde",
        text: "Entry is $10 for each adult and includes Tuzigoot for seven days. Children 15 and under are free.",
        destination: "Montezuma Castle National Monument, Camp Verde, AZ"
      },
      {
        name: "Casa Grande Ruins",
        place: "Coolidge",
        text: "Free. The monument is in Coolidge, about 20 miles from the city of Casa Grande.",
        destination: "Casa Grande Ruins National Monument, 1100 W Ruins Dr, Coolidge, AZ"
      },
      {
        name: "Wupatki",
        place: "North of Flagstaff",
        text: "About 45 minutes from Flagstaff. Bring water and fuel, since there is neither food nor gas on the loop. Part of the road was under repair in fall 2026, so check that both ends are open.",
        destination: "Wupatki National Monument Visitor Center, AZ"
      },
      {
        name: "S’edav Va’aki Museum",
        place: "Phoenix",
        text: "Known until 2023 as Pueblo Grande. It preserves a platform mound and canals beside the airport, and closes on Tuesdays and Wednesdays.",
        destination: "S'edav Va'aki Museum, 4619 E Washington St, Phoenix, AZ"
      }
    ],
    notes: [
      "These places still matter to the tribes whose ancestors built them. Stay on the trail, keep off the walls, and leave every piece of pottery where it lies. Taking one is a federal crime.",
      "From March to November the Navajo Nation is an hour ahead of the rest of Arizona, which matters if you have booked a guide at Canyon de Chelly."
    ],
    related: [
      "celebrate-arizonas-rich-heritage",
      "flagstaff-mountain-town",
      "sedona-red-rocks",
      "route-66-through-arizona"
    ]
  },
  'best-desert-resorts-spas': {
    title: "Desert Resorts and Spas Worth Choosing",
    name: "Resorts and spas",
    category: "Where to stay",
    hero: "phoenician",
    tagline: "How the well-known names differ, and what is being rebuilt",
    lead: "Arizona’s big resorts look much alike in photographs. In person they are very different, and choosing the wrong one is an expensive mistake. Some are small towns with several pools and a golf course. Others are old houses with a few dozen rooms and a good fireplace. What follows is meant to help you tell them apart.",
    facts: [
      [
        "Highest rates",
        "January through April"
      ],
      [
        "Lowest rates",
        "June through early September"
      ],
      [
        "Often added",
        "A daily resort fee, and parking"
      ]
    ],
    sections: [
      {
        heading: "Phoenix’s grand hotel",
        photo: "biltmore",
        body: [
          "The Arizona Biltmore opened in February 1929, eight months before the stock market crashed. Visitors have been crediting it to Frank Lloyd Wright ever since. The architect was Albert Chase McArthur, who had once worked for him, and Wright came as a consultant. The walls are made of patterned concrete blocks cast on the property with desert sand, and at dusk the light and shadow on them are reason enough to come for a drink.",
          "The Phoenician, against the south side of Camelback Mountain, is the other hotel that can fill several days without your leaving it. Come to either one for pools, tennis, golf and people-watching. If the idea of a lobby full of conference badges makes you tired, read on."
        ]
      },
      {
        heading: "Small, old and quiet",
        photo: "royalpalms",
        body: [
          "Royal Palms and the Hermosa Inn both began as private houses. The first was a winter home built in 1929 for a New York financier and his wife. The second was the studio of Lon Megargee, a cowboy painter who took in paying guests during the 1930s and lost the place in a divorce a few years later. Each has kept its thick walls, its courtyards and its low doorways.",
          "They are ten minutes from the center of Scottsdale and feel much farther. Book one of them for a couple of nights without a plan. At the Hermosa, dinner on the patio at Lon’s in cool weather, with mesquite burning in the outdoor fireplaces, is the evening guests go home talking about."
        ]
      },
      {
        heading: "Red rock and running water",
        photo: "oakcreek",
        body: [
          "In Sedona the choice is between the creek and the canyon. L’Auberge puts you among the sycamores on the bank of Oak Creek, close enough to hear the water, with the shops of Uptown just above. Enchantment is several miles out of town at the mouth of Boynton Canyon, where the walls rise on three sides and a trail begins near the gate.",
          "Enchantment is in the middle of a 47 million dollar renovation that is due to be finished in March 2027. It would be sensible to ask exactly what will be open before you pay for a week there."
        ]
      },
      {
        heading: "If the spa is the point",
        photo: null,
        body: [
          "Miraval, on 400 acres north of Tucson, was built around the idea of a week spent taking better care of yourself. Guests must be at least 18. The rate covers meals, most activities and transportation from the Tucson airport, so the figure that shocks you at first is closer to the whole cost of the trip than it would be elsewhere.",
          "You do not need to stay the night to use a good spa. Many resorts in Scottsdale and Paradise Valley sell treatments to visitors and let them spend the rest of the day by the pool, though the rules change with the season and weekends are often held for hotel guests. A Tuesday in June is the bargain. Call and ask what the price of a massage includes."
        ]
      }
    ],
    stopsHeading: "The hotels",
    stops: [
      {
        name: "Arizona Biltmore",
        place: "Phoenix",
        text: "The history, the architecture and several pools, about 15 minutes from the airport.",
        destination: "Arizona Biltmore, 2400 E Missouri Ave, Phoenix, AZ"
      },
      {
        name: "The Hermosa Inn",
        place: "Paradise Valley",
        text: "A painter’s adobe house with a restaurant that is worth a visit even if you sleep elsewhere.",
        destination: "The Hermosa Inn, 5532 N Palo Cristi Rd, Paradise Valley, AZ"
      },
      {
        name: "L’Auberge de Sedona",
        place: "Sedona",
        text: "Cottages beside Oak Creek. Ask for one near the water, and for a fireplace in winter.",
        destination: "L'Auberge de Sedona, 301 L'Auberge Ln, Sedona, AZ"
      },
      {
        name: "Miraval Arizona",
        place: "North of Tucson",
        text: "Adults only, with meals and most activities included in the rate.",
        destination: "Miraval Arizona, 5000 E Via Estancia Miraval, Tucson, AZ"
      }
    ],
    notes: [
      "Compare the final price and not the nightly rate. Resort fees in Phoenix and Scottsdale often add between 40 and 65 dollars a day, before parking.",
      "Sanctuary Camelback Mountain is renovating its rooms and casitas in a first phase due to finish by September 2027. Ask about the schedule before you book."
    ],
    related: [
      "scottsdale-art-district-guide",
      "sedona-red-rocks",
      "phoenix-best-rooftop-bars",
      "bisbee-artistic-colony"
    ]
  },
  'bisbee-artistic-colony': {
    title: "Bisbee, the Copper Town That Artists Kept",
    name: "Bisbee",
    category: "Towns",
    hero: "bisbeenight",
    tagline: "A mile high in the Mule Mountains, near the Mexican border",
    lead: "You reach Bisbee through a tunnel. On the far side the highway drops into a narrow canyon, and the town is suddenly there on both walls of it, houses stacked above houses and joined by flights of concrete stairs. It was one of the largest places in the Arizona Territory. It is now one of the most enjoyable to spend a night in.",
    facts: [
      [
        "From Phoenix",
        "About 3 hours 30 minutes"
      ],
      [
        "From Tucson",
        "About 1 hour 40 minutes"
      ],
      [
        "Stay",
        "One night at least, two if you can"
      ]
    ],
    sections: [
      {
        heading: "What the copper paid for",
        photo: "bisbee",
        body: [
          "By 1910 more than 9,000 people lived here, and the money showed. The brick buildings on Main Street and the Copper Queen Hotel date from those years, when this canyon supplied copper to a country that was wiring itself for electricity.",
          "There was a harder side to it. In July 1917, when miners went on strike, the sheriff and a force of armed men rounded up nearly 1,200 people before breakfast, loaded them into cattle cars and left them in the New Mexico desert. The Bisbee Mining and Historical Museum, in the company’s former headquarters, tells the story plainly. Go there first, because you will look at the town differently afterward."
        ]
      },
      {
        heading: "Into the mountain, then up the stairs",
        photo: null,
        body: [
          "The Queen Mine shut in 1975, and within a year the town was taking visitors through it. You are given a hard hat, a lamp and a yellow slicker, and you straddle a small train that runs straight into the hillside. Retired miners have long been the guides, and they explain drilling and blasting in the tone of people who did it for a living. Bring a sweater, because it is about 47 degrees inside, whatever the weather in town.",
          "When the company left, the houses sold for next to nothing, and painters, potters and assorted dropouts bought them. Their successors keep the galleries on Main Street and paint the retaining walls. The way to see it is on foot. Choose a staircase, climb until the street disappears, and follow the lanes along the hillside past small gardens and porches with a view of the whole canyon.",
          "After dark, walk up Brewery Gulch, which once had dozens of saloons and still has enough. Most day visitors have gone by then. The lights climb the hills on either side, music comes out of a doorway or two, and you understand why people who came for a weekend in 1978 are still here."
        ]
      }
    ],
    stopsHeading: "Where to go",
    stops: [
      {
        name: "Queen Mine Tours",
        place: "Beside Highway 80",
        text: "Reserve ahead and arrive 20 minutes early in closed shoes. The tour takes a little over an hour.",
        destination: "Queen Mine Tours, 478 N Dart Rd, Bisbee, AZ"
      },
      {
        name: "Bisbee Mining and Historical Museum",
        place: "Old Bisbee",
        text: "The strike, the deportation and the engineering, in the building where the decisions were made.",
        destination: "Bisbee Mining and Historical Museum, 5 Copper Queen Plaza, Bisbee, AZ"
      },
      {
        name: "Copper Queen Hotel",
        place: "Old Bisbee",
        text: "Open since 1902. Take a drink out to the terrace, even if you are staying somewhere else.",
        destination: "Copper Queen Hotel, 11 Howell Ave, Bisbee, AZ"
      },
      {
        name: "Lavender Pit",
        place: "South of town",
        text: "An open pit of about 300 acres that swallowed whole neighborhoods. There is a free overlook beside the highway.",
        destination: "Lavender Pit overlook, Highway 80, Bisbee, AZ"
      }
    ],
    notes: [
      "Streets in Old Bisbee are steep and narrow, and parking is scarce. Leave the car in one of the lots at the bottom and walk.",
      "The Bisbee 1000, a race over nine staircases and more than 1,000 steps, is listed for October 16, 2027. Rooms fill for it, so book early or choose another weekend.",
      "Tombstone is half an hour away and easy to see on the drive down."
    ],
    related: [
      "prescott-old-west",
      "ancient-civilizations-southwest",
      "route-66-through-arizona",
      "flagstaff-mountain-town"
    ]
  },
  'celebrate-arizonas-rich-heritage': {
    title: "Native Arizona, and How to Visit With Respect",
    name: "Native Arizona",
    category: "Culture",
    hero: "monumentvalley",
    tagline: "Twenty-two tribal nations, and a few good places to begin",
    lead: "Twenty-two federally recognized tribes have land in Arizona, and more than a quarter of the state is theirs. A visitor crosses in and out of these nations without always noticing. It is worth noticing. Each has its own government, its own laws and its own idea of what guests may do, and the places that welcome visitors are among the most memorable in the Southwest.",
    facts: [
      [
        "Begin at",
        "The Heard Museum, Phoenix"
      ],
      [
        "Best season",
        "Spring and fall"
      ],
      [
        "Always ask",
        "Before taking a photograph"
      ]
    ],
    sections: [
      {
        heading: "Start at the Heard",
        photo: "heard",
        body: [
          "The Heard Museum in Phoenix has been collecting American Indian art since 1929, and it is the best preparation for everything else on this page. Give the most time to the permanent exhibition on Arizona’s tribes and to the one on Indian boarding schools, where children were sent to be separated from their languages and families. People come out of that room quietly.",
          "Two events are worth arranging a trip around. The World Championship Hoop Dance Contest is on February 6 and 7 in 2027, with dancers of all ages competing on the grass, and the Indian Fair and Market in March brings hundreds of artists who will talk to you about their work. Both are outdoors, both are busy, and tickets are cheaper in advance."
        ]
      },
      {
        heading: "The Navajo Nation",
        photo: "monumentsnow",
        body: [
          "The Navajo Nation covers about 27,000 square miles of Arizona, New Mexico and Utah, an area larger than West Virginia. Monument Valley and Canyon de Chelly are both within it. A Navajo guide can take you to parts of either that you may not enter alone, and will usually tell you more in two hours than you could learn from a week of reading.",
          "At Ganado, the Hubbell Trading Post has been doing business since the 1870s and is now looked after by the National Park Service. The floor still creaks, and there is still flour on the shelves. In the rug room you can buy weaving with the name of the weaver on the tag, which is the right way to buy it."
        ]
      },
      {
        heading: "The Hopi villages",
        photo: null,
        body: [
          "The Hopi live on three high mesas entirely surrounded by the Navajo Nation, in villages that include some of the oldest continuously occupied places in North America. This is a deeply private community that permits visitors, and it helps to think of yourself as a guest in someone’s home. Photographs, recordings, sketches and even written notes are not allowed in the villages.",
          "Go with a certified Hopi guide. Walpi, at the narrow end of First Mesa, has been open through guided visits, and the Hopi Cultural Center on Second Mesa has a restaurant, a small hotel and people who can tell you what is open that day. Villages close to outsiders for ceremonies, sometimes with little notice, and the only proper response is to come back another time."
        ]
      },
      {
        heading: "San Xavier, south of Tucson",
        photo: "sanxavier",
        body: [
          "The white church in the desert south of Tucson was finished in 1797 by Franciscans, using the labor of the O’odham people whose village it stood in. It is still their parish. Masses, baptisms and funerals take priority over sightseers, and the painted interior is most moving when somebody in the front pew is there to pray.",
          "On weekends, families often set up stands in the plaza and make fry bread to order over mesquite fires. Take cash, eat it while it is hot, and climb the small hill to the east for the view back over the towers."
        ]
      }
    ],
    stopsHeading: "Where to go",
    stops: [
      {
        name: "Heard Museum",
        place: "Phoenix",
        text: "General admission is free on first Friday evenings, except in March. The shop sells work bought directly from Native artists.",
        destination: "Heard Museum, 2301 N Central Ave, Phoenix, AZ"
      },
      {
        name: "Hubbell Trading Post",
        place: "Ganado",
        text: "Open daily from 8 to 5, an hour from Canyon de Chelly by car.",
        destination: "Hubbell Trading Post National Historic Site, Ganado, AZ"
      },
      {
        name: "Hopi Cultural Center",
        place: "Second Mesa",
        text: "Call ahead. Hours have been irregular, and this is the place to arrange a guide.",
        destination: "Hopi Cultural Center, Second Mesa, AZ"
      },
      {
        name: "Mission San Xavier del Bac",
        place: "South of Tucson",
        text: "Free, with a box for donations toward the long restoration.",
        destination: "Mission San Xavier del Bac, 1950 W San Xavier Rd, Tucson, AZ"
      }
    ],
    notes: [
      "Alcohol is illegal on the Navajo and Hopi reservations. Do not carry it, even unopened.",
      "The Navajo Nation observes daylight saving time and the Hopi villages do not, so for much of the year they are an hour apart. Confirm which clock a tour is using.",
      "When buying jewelry or weaving, ask who made it and what it is made of. An honest seller will be pleased to tell you."
    ],
    related: [
      "ancient-civilizations-southwest",
      "route-66-through-arizona",
      "scottsdale-art-district-guide",
      "flagstaff-mountain-town"
    ]
  },
  'flagstaff-mountain-town': {
    title: "Flagstaff, a Railroad Town Under Dark Skies",
    name: "Flagstaff",
    category: "Towns",
    hero: "humphreys",
    tagline: "Pine forest, snow and stars, two hours north of Phoenix",
    lead: "People from Phoenix drive to Flagstaff in July to put on a sweater. The town is at 6,909 feet in a forest of ponderosa pine, below the highest mountain in Arizona, and it can be 30 degrees cooler than the desert it is two hours away from. Many visitors only sleep here on the way to the Grand Canyon. It deserves a day and an evening of its own.",
    facts: [
      [
        "From Phoenix",
        "About 2 hours 15 minutes"
      ],
      [
        "To the Grand Canyon",
        "About 1 hour 30 minutes"
      ],
      [
        "Pack",
        "A warm layer, in any month"
      ]
    ],
    sections: [
      {
        heading: "Downtown, and the trains",
        photo: "flagstaff",
        body: [
          "The railroad arrived in 1882 and has never stopped running through the middle of town. Freight trains go by at all hours a few yards from Route 66, and conversation on the patios pauses for them. The streets just north of the tracks are lined with sandstone and brick buildings from around 1900, now holding bookshops, outfitters, bars and restaurants that students from the university can afford, along with a few that they cannot.",
          "Atria, one of those few, was the only restaurant in northern Arizona to be recommended in the first Michelin guide to the Southwest. For a beer, walk south under the tracks to Mother Road Brewing. The Weatherford Hotel, open since 1900, has an upstairs balcony that is hard to leave on a summer evening."
        ]
      },
      {
        heading: "The town that turned its lights down",
        photo: "lowell",
        body: [
          "Percival Lowell built an observatory on the hill west of downtown in 1894 and spent years mapping canals on Mars that turned out not to exist. The institution recovered. In 1930 a young assistant named Clyde Tombaugh, comparing photographs taken there a few nights apart, found the moving speck that was named Pluto.",
          "Flagstaff has been protecting its darkness since 1958, when it banned advertising searchlights, and in 2001 it was named the first International Dark Sky City. On a clear night you can see the Milky Way from the edge of a neighborhood. Go up to Lowell in the late afternoon, see the exhibits and stay for the telescopes. The ticket is good all day, so you can go down to dinner and come back."
        ]
      },
      {
        heading: "Into the canyon next door",
        photo: "walnut",
        body: [
          "Ten minutes east of town, Walnut Canyon cuts through the forest, and in its limestone ledges the Sinagua people built their houses about 800 years ago. The Island Trail goes down 240 steps and directly past 25 of the rooms, close enough to see how each stone was set. The climb back is steep, and at this altitude you will feel it.",
          "In summer, ride the gondola at Arizona Snowbowl to about 11,500 feet, where the view reaches the rim of the Grand Canyon. In a good winter the same slopes have skiing into spring. The ski season for 2026 to 2027 opened on November 19."
        ]
      }
    ],
    stopsHeading: "Where to go",
    stops: [
      {
        name: "Lowell Observatory",
        place: "Mars Hill",
        text: "Open from noon into the evening, and listed as closed on Tuesdays. Adults pay $29. Check the forecast for cloud.",
        destination: "Lowell Observatory, 1400 W Mars Hill Rd, Flagstaff, AZ"
      },
      {
        name: "Museum of Northern Arizona",
        place: "North of downtown",
        text: "Open daily from 10 to 5, on the road to the Grand Canyon. Adults pay $18.",
        destination: "Museum of Northern Arizona, 3101 N Fort Valley Rd, Flagstaff, AZ"
      },
      {
        name: "Walnut Canyon",
        place: "East of town",
        text: "Start the Island Trail well before closing time. The Rim Trail is short, level and also worth doing.",
        destination: "Walnut Canyon National Monument, Flagstaff, AZ"
      },
      {
        name: "Arizona Snowbowl",
        place: "San Francisco Peaks",
        text: "The mountain road can require chains or four-wheel drive after a storm.",
        destination: "Arizona Snowbowl, 9300 N Snowbowl Rd, Flagstaff, AZ"
      }
    ],
    notes: [
      "Alcohol and exercise both hit harder at 7,000 feet. Drink more water than you think you need on the first day.",
      "Trains sound their way through downtown at night. If you sleep lightly, ask for a room on the far side of the hotel.",
      "The direct road between Flagstaff and Sedona, Highway 89A through Oak Creek Canyon, is closed for repairs through much of 2027. Use Interstate 17."
    ],
    related: [
      "route-66-through-arizona",
      "sedona-red-rocks",
      "ancient-civilizations-southwest",
      "prescott-old-west"
    ]
  },
  'phoenix-best-rooftop-bars': {
    title: "Rooftop Bars Around Phoenix",
    name: "Rooftop bars",
    category: "Food and drink",
    hero: "phoenix",
    tagline: "Five places to watch the sun go down with a drink in hand",
    lead: "Phoenix came late to rooftop bars, perhaps because for a third of the year nobody wants to be on a roof. From October to April it makes up for lost time. The air is dry and warm, the mountains turn purple at the edge of the city, and the sunsets are as good as people say. Each of these five gives you a different view of it.",
    facts: [
      [
        "Season",
        "October through April"
      ],
      [
        "Arrive",
        "45 minutes before sunset"
      ],
      [
        "Highest",
        "Skysill, on the 18th floor"
      ]
    ],
    sections: [
      {
        heading: "Downtown Phoenix",
        photo: null,
        body: [
          "Floor 13 is on top of the Hilton Garden Inn, an Art Deco tower finished in 1932 for a bank and the county’s doctors. Hitchcock used the building in the opening shots of Psycho, and the lobby deserves a look on the way up. It is entirely outdoors, with a fire pit and lounge chairs, and it is a comfortable size. In December it dresses up for the holidays and the line grows accordingly.",
          "Eden is a pool terrace on the third floor of the Kimpton Hotel Palomar, close to the arena and the ballpark. Three floors does not sound like much of a rooftop, yet the towers all around make it feel like a clearing in a forest of lit windows. By day it is a place to swim. Before a Suns game it is loud and cheerful."
        ]
      },
      {
        heading: "Eighteen floors above Tempe Town Lake",
        photo: "tempelake",
        body: [
          "Skysill, at the Westin in Tempe, has the height. You can see the lake, the stadium set into its hillside and the planes lined up for Sky Harbor, one behind another, with their landing lights on. On warm weekends it turns into a pool party for people in their twenties. If you would like to hear the person you came with, choose a weeknight."
        ]
      },
      {
        heading: "Old Town, facing Camelback",
        photo: "oldtown",
        body: [
          "Outrider is on the seventh floor of the Canopy hotel in Old Town Scottsdale, pointed straight at Camelback Mountain. When the sky behind it turns orange, everybody in the bar stops talking to take the same photograph. Seats are first come, first served, so be there well before the hour printed in the weather forecast."
        ]
      },
      {
        heading: "Chandler, with parrots",
        photo: "chandler",
        body: [
          "The Perch is the odd one out, and possibly the most fun. Downstairs is a brewery patio shared with dozens of rescued tropical birds in large aviaries. Upstairs is an open-air bar with about 60 beers on tap and a view over the low roofs of downtown Chandler. Nobody dresses up for it."
        ]
      }
    ],
    stopsHeading: "Directions",
    stops: [
      {
        name: "Floor 13",
        place: "Downtown Phoenix",
        text: "On Monroe Street, a short walk from the light rail.",
        destination: "Hilton Garden Inn Phoenix Downtown, 15 E Monroe St, Phoenix, AZ"
      },
      {
        name: "Skysill",
        place: "Tempe",
        text: "Take the hotel elevator. Hours are shorter from Monday to Thursday.",
        destination: "Skysill Rooftop Lounge, 11 E 7th St, Tempe, AZ"
      },
      {
        name: "Outrider",
        place: "Old Town Scottsdale",
        text: "No reservations at the bar. Weekday sunsets are easier than Fridays.",
        destination: "Canopy by Hilton Scottsdale Old Town, 7142 E 1st St, Scottsdale, AZ"
      },
      {
        name: "The Perch",
        place: "Downtown Chandler",
        text: "Listed as closed on Mondays. The birds are most active in daylight.",
        destination: "The Perch Pub and Brewery, 232 S Wall St, Chandler, AZ"
      }
    ],
    notes: [
      "It can still be 100 degrees at nine o’clock on a June night, and a roof gives back the heat it took in all day. In summer, go for a late drink or not at all.",
      "Bars change hands and hours quickly, and hotels close their roofs for private parties. Call on the day.",
      "The light rail runs past the downtown hotels and into Tempe, so nobody in your group needs to drive."
    ],
    related: [
      "scottsdale-art-district-guide",
      "best-desert-resorts-spas",
      "flagstaff-mountain-town",
      "bisbee-artistic-colony"
    ]
  },
  'prescott-old-west': {
    title: "Prescott and the Saloon That Saved Its Bar",
    name: "Prescott",
    category: "Towns",
    hero: "watson",
    tagline: "The territory’s first capital, a mile above sea level",
    lead: "Prescott was laid out in 1864 as the capital of the new Arizona Territory, and it still looks like a place that expected to matter. There is a granite courthouse on a broad lawn, a street of saloons facing it, and Victorian houses under the elms. At more than 5,300 feet it is also far cooler than Phoenix, which is under two hours away, and on a summer weekend much of the Valley seems to have had the same idea.",
    facts: [
      [
        "From Phoenix",
        "About 1 hour 45 minutes"
      ],
      [
        "Elevation",
        "5,367 feet"
      ],
      [
        "Rodeo week, 2027",
        "June 28 to July 4"
      ]
    ],
    sections: [
      {
        heading: "Whiskey Row",
        photo: "prescott",
        body: [
          "Around 1900 there were some 40 saloons on this block of Montezuma Street, and on July 14 of that year a fire destroyed nearly all of them, along with much of the town. The story every bartender tells is true in its essentials. As the flames came closer, customers at the Palace picked up the heavy carved bar, carried it across the street to the courthouse lawn, and went on drinking.",
          "The saloon was rebuilt around that bar in 1901, and you can put your elbows on it today. The rest of the Row is a mixture of galleries, boot shops and places to hear a band. Come at lunchtime for the history and after nine for the noise."
        ]
      },
      {
        heading: "A capital twice over",
        photo: null,
        body: [
          "Prescott lost the capital to Tucson in 1867, won it back ten years later, and lost it for good to Phoenix in 1889. You can see where it began at the Sharlot Hall Museum, where the first governor’s house, a large log building put up in 1864, stands on its original ground. Sharlot Hall, a poet and rancher who became the territory’s historian, rescued the building and spent the rest of her life filling it.",
          "The courthouse across from Whiskey Row dates from 1916. The bronze rider in front of it, dedicated in 1907, honors Buckey O’Neill, a former mayor who was killed in Cuba with Theodore Roosevelt’s Rough Riders. On summer evenings there is often music on the lawn, and half the town brings chairs.",
          "The rodeo has been held every year since July 4, 1888, and Prescott calls it the oldest in the world. Whatever other towns may say about that, it is a serious rodeo, with a parade through downtown that is usually held on the Saturday. Rooms for that week are taken months ahead."
        ]
      }
    ],
    stopsHeading: "Where to go",
    stops: [
      {
        name: "The Palace",
        place: "Whiskey Row",
        text: "Food and drinks under a pressed-tin ceiling. Ask to be shown which bar is the one that was carried out.",
        destination: "The Palace Restaurant and Saloon, 120 S Montezuma St, Prescott, AZ"
      },
      {
        name: "Sharlot Hall Museum",
        place: "West Gurley Street",
        text: "Four acres of historic buildings and gardens. Closed on Mondays, and hours change with the season.",
        destination: "Sharlot Hall Museum, 415 W Gurley St, Prescott, AZ"
      },
      {
        name: "Watson Lake",
        place: "Granite Dells",
        text: "Rounded granite about 1.4 billion years old rises straight out of the water. Rent a kayak, or walk the loop of nearly five miles. Swimming is not allowed.",
        destination: "Watson Lake Park, 3101 Watson Lake Rd, Prescott, AZ"
      },
      {
        name: "Courthouse Plaza",
        place: "Downtown",
        text: "Park once and walk. Nearly everything downtown is within a few blocks of the lawn.",
        destination: "Yavapai County Courthouse Plaza, Prescott, AZ"
      }
    ],
    notes: [
      "Parking at Watson Lake is $5. The light on the rocks is best in the last hour of the day.",
      "It snows here a few times each winter, and usually melts within a day or two.",
      "Jerome is about an hour away over Mingus Mountain, on a road with a great many curves. The two make a good weekend."
    ],
    related: [
      "bisbee-artistic-colony",
      "route-66-through-arizona",
      "sedona-red-rocks",
      "flagstaff-mountain-town"
    ]
  },
  'route-66-through-arizona': {
    title: "Route 66 Across Arizona, From Holbrook to Oatman",
    name: "Route 66",
    category: "Road trips",
    hero: "seligman",
    tagline: "Two days, four towns and the longest stretch still in one piece",
    lead: "Route 66 turned 100 in November 2026, and Arizona has more to show for it than most states. Interstate 40 replaced the road in pieces and took the traffic with it, but west of Ash Fork about 158 miles of the old highway survive without a break. Allow two days to drive from the Petrified Forest to the Colorado River, going west, as nearly everybody did.",
    facts: [
      [
        "Allow",
        "Two days, going west"
      ],
      [
        "Longest unbroken stretch",
        "About 158 miles"
      ],
      [
        "Sleep in",
        "Winslow or Williams"
      ]
    ],
    sections: [
      {
        heading: "Holbrook and the painted country",
        photo: "petrified",
        body: [
          "Start inside Petrified Forest National Park, which has a piece of the old road within its boundaries. A line of telephone poles crosses the grassland where the highway used to run, and the rusted shell of a 1932 Studebaker is parked beside it. The road through the park then takes you south past striped badlands and logs that turned to quartz more than 200 million years ago.",
          "In Holbrook, the Wigwam Motel has been renting concrete tepees since 1950. They are round, small and quite comfortable, and the vintage cars out front belong to the place. The gates of the park close in the late afternoon, so see the forest before you check in."
        ]
      },
      {
        heading: "Winslow, for dinner and a night",
        photo: "laposada",
        body: [
          "Everyone stops at the corner of Second and Kinsley to stand beside a statue and hum the Eagles song that made the town famous. It takes ten minutes. Then walk three blocks to La Posada, the railroad hotel that Mary Colter designed in 1930. It stood closed for 40 years, and the railroad came close to tearing it down.",
          "Have dinner in the Turquoise Room and take a chair by the tracks afterward to watch the freight trains. If you can afford one good hotel on this trip, make it this one."
        ]
      },
      {
        heading: "Flagstaff and Williams",
        photo: "flagstaff",
        body: [
          "The road climbs into the pines at Flagstaff, where Route 66 is still the main street, and goes on to Williams, which held out longer than any other town. Lawsuits kept the interstate away until October 13, 1984, when Williams became the last place on the whole of Route 66 to be bypassed. The highway was struck from the maps the next year.",
          "Williams has made a good living from its neon ever since. It is also the station for the train to the Grand Canyon, so you could easily add a day here."
        ]
      },
      {
        heading: "Seligman to the river",
        photo: "route66",
        body: [
          "At Ash Fork you leave the interstate and do not need it again. When Interstate 40 opened, Seligman emptied almost overnight. Angel Delgadillo, the town barber, thought that people would come back for the old road if somebody asked them to, and in 1987 he and his neighbors persuaded the state to preserve it. The revival spread from his shop to all eight states on the route.",
          "Beyond Kingman the pavement narrows and climbs over Sitgreaves Pass in a series of tight curves with very few guardrails. On the other side is Oatman, a mining camp where the wild burros, descended from animals the miners turned loose, walk into the shops looking for something to eat. After that the road runs down to the Colorado River at Topock, and Arizona is behind you."
        ]
      }
    ],
    stopsHeading: "Stops along the way",
    stops: [
      {
        name: "Petrified Forest National Park",
        place: "East of Holbrook",
        text: "Open from 8 to 5. Enter at the north end and allow at least three hours.",
        destination: "Painted Desert Visitor Center, Petrified Forest National Park, AZ"
      },
      {
        name: "La Posada",
        place: "Winslow",
        text: "Walk through the gardens and public rooms, which are open to everyone.",
        destination: "La Posada Hotel, 303 E 2nd St, Winslow, AZ"
      },
      {
        name: "Delgadillo’s barbershop and gift shop",
        place: "Seligman",
        text: "The unofficial headquarters of the road. Bring cash for the Snow Cap drive-in nearby.",
        destination: "Angel & Vilma Delgadillo's Route 66 Gift Shop, 22265 W Historic Route 66, Seligman, AZ"
      },
      {
        name: "Hackberry General Store",
        place: "Between Seligman and Kingman",
        text: "Old pumps, old cars and cold root beer, listed as open from 9 to 5.",
        destination: "Hackberry General Store, 11255 E Highway 66, Hackberry, AZ"
      }
    ],
    notes: [
      "Fill the tank in Seligman and again in Kingman. Do not take a large motorhome or a trailer over Sitgreaves Pass, where vehicles longer than 40 feet are prohibited.",
      "Feeding the burros in Oatman is discouraged, and they do bite and kick.",
      "The Route 66 Fun Run, from Seligman to Topock, takes place around the first weekend of May. It is either the best or the worst time to come, depending on how you feel about 800 old cars."
    ],
    related: [
      "flagstaff-mountain-town",
      "ancient-civilizations-southwest",
      "prescott-old-west",
      "celebrate-arizonas-rich-heritage"
    ]
  },
  'scottsdale-art-district-guide': {
    title: "An Evening in Scottsdale’s Gallery District",
    name: "Scottsdale galleries",
    category: "Art",
    hero: "oldtown",
    tagline: "Come on a Thursday, and begin before dinner",
    lead: "Artists settled in Scottsdale while it was still a small farm town, and winter visitors have been buying from them ever since. The galleries are gathered on a few blocks at the southern end of Old Town, along Main Street and Marshall Way, and on Thursday evenings they stay open late, pour some wine and leave the doors open. It is free, nobody will press you to buy, and you can do the whole thing on foot.",
    facts: [
      [
        "ArtWalk",
        "Thursdays, 7 to 9 p.m."
      ],
      [
        "Museums open late",
        "Thursday"
      ],
      [
        "Best months",
        "November through April"
      ]
    ],
    sections: [
      {
        heading: "Main Street and Marshall Way",
        photo: "scottsdale",
        body: [
          "The two streets have different personalities. Main Street leans toward the West, with bronze horses, desert landscapes and old Navajo weaving, some of it fine enough to belong in a museum and priced accordingly. Around the corner on Marshall Way you will find more abstract painting, glass and photography.",
          "Go in even if you have no intention of buying. The people behind the desks tend to know a great deal and enjoy being asked. A useful question in any gallery is which artists live nearby, because it usually leads to a story and occasionally to an invitation to a studio."
        ]
      },
      {
        heading: "Two museums to see first",
        photo: null,
        body: [
          "Begin around four o’clock. Western Spirit, on Marshall Way, stays open until eight on Thursdays from November through April and added a large new wing in March 2026. It takes the history of the West seriously, with saddles, posters and Native art, and it will help you make sense of what is hanging in the galleries down the street.",
          "The Museum of Contemporary Art is a few minutes’ walk east, in a former movie theater on the Civic Center lawn, and on Thursdays you pay whatever you wish. Do not leave without sitting in Knight Rise, James Turrell’s small concrete room with an oval opening to the sky. Around sunset the patch of blue overhead appears to become solid. It is reason enough to come to Old Town."
        ]
      },
      {
        heading: "The two architects in the desert",
        photo: "taliesin",
        body: [
          "The galleries came because artists were already here, and two builders did as much as anyone to draw them. Frank Lloyd Wright bought desert land below the McDowell Mountains in 1937 and built Taliesin West with his apprentices, out of the stones that were lying on it. His student Paolo Soleri stayed on, started his own workshop in Paradise Valley and paid for it by casting bronze bells.",
          "Both are open. Reserve Taliesin West for a morning, and stop at Cosanti, Soleri’s workshop, on the way back into town. If you come on a weekday morning you may see the bronze being poured."
        ]
      }
    ],
    stopsHeading: "Where to go",
    stops: [
      {
        name: "Western Spirit",
        place: "Marshall Way",
        text: "Open until 5 most days, and until 8 on Thursdays from November through April.",
        destination: "Western Spirit Scottsdale's Museum of the West, 3830 N Marshall Way, Scottsdale, AZ"
      },
      {
        name: "SMoCA",
        place: "Civic Center",
        text: "Closed on Mondays and Tuesdays. Standard admission is $16, and Thursdays are pay what you wish.",
        destination: "Scottsdale Museum of Contemporary Art, 7374 E 2nd St, Scottsdale, AZ"
      },
      {
        name: "Taliesin West",
        place: "North Scottsdale",
        text: "By tour only, about 30 minutes from Old Town. Popular times sell out in winter.",
        destination: "Taliesin West, 12621 N Frank Lloyd Wright Blvd, Scottsdale, AZ"
      },
      {
        name: "Cosanti",
        place: "Paradise Valley",
        text: "The bell gallery is free. Guided tours run on Monday, Wednesday and Friday mornings.",
        destination: "Cosanti, 6433 E Doubletree Ranch Rd, Paradise Valley, AZ"
      }
    ],
    notes: [
      "Many restaurants near the galleries are full on Thursdays in season. Reserve a table for 8:30 and see the art first.",
      "In November, Canal Convergence fills the waterfront with large illuminated works, a ten-minute walk north of the galleries.",
      "In summer some galleries close for weeks at a time and shorten their Thursday hours."
    ],
    related: [
      "best-desert-resorts-spas",
      "phoenix-best-rooftop-bars",
      "celebrate-arizonas-rich-heritage",
      "sedona-red-rocks"
    ]
  },
  'sedona-red-rocks': {
    title: "Sedona Without the Traffic",
    name: "Sedona",
    category: "Towns",
    hero: "courthouse",
    tagline: "Where to stand, when to go and what is closed this year",
    lead: "The first view of Sedona from Highway 179 makes people pull over, and everyone else had the same plan. Fewer than 10,000 people live here and a few million come each year, nearly all of them on two roads. It is still worth it. The town rewards anyone willing to get up early, eat at odd hours and leave the car where it is.",
    facts: [
      [
        "From Phoenix",
        "About 2 hours"
      ],
      [
        "Quietest",
        "Tuesday to Thursday, before 9"
      ],
      [
        "Closed",
        "Highway 89A north, through much of 2027"
      ]
    ],
    sections: [
      {
        heading: "The rocks, and the best hour to see them",
        photo: "cathedral",
        body: [
          "The cliffs are sandstone, colored by a thin coat of iron oxide that is, in plain terms, rust. At noon they look flat and a little pink. In the first and last hours of the day they seem to be lit from inside, and this is why a visitor who sleeps here sees a different place from the one who came for lunch.",
          "For the view of Cathedral Rock that you know from pictures, go down to the creek at Crescent Moon in the late afternoon. To climb it, start at sunrise. The trail is under a mile each way and steep enough that you will use your hands. On days when the free shuttle is running, the lot at the trailhead is closed, and you ride from one of the park-and-ride lots."
        ]
      },
      {
        heading: "An easier walk with a better reason",
        photo: "bellrock",
        body: [
          "The path around Bell Rock and Courthouse Butte is the one to choose if you have time for only one. It is about four miles, nearly level, and it leaves the crowds behind once you pass to the far side of the butte. Bring more water than seems necessary, because there is little shade.",
          "Bell Rock is also one of four places, with Cathedral Rock, Airport Mesa and Boynton Canyon, that are said to be vortexes, where the energy of the earth is supposed to gather. The idea became popular around 1980, thanks largely to a psychic named Page Bryant. Geologists have found nothing unusual at any of the four. They are lovely places to sit quietly, which may be all that is required."
        ]
      },
      {
        heading: "In town",
        photo: "sedona",
        body: [
          "Tlaquepaque is a shopping village that is easy to like. A developer named Abe Miller put it up in the early 1970s after promising the previous owners that he would not harm their sycamores, and the walls were built around the trees. The galleries are good and the courtyards are cool even in June.",
          "The Chapel of the Holy Cross, set between two spires of rock south of town, was commissioned by a local sculptor, Marguerite Brunswig Staude, and finished in 1956. It is a small room with an enormous window. Entry is free, and the parking lot is the only difficult part, so be there when it opens at nine."
        ]
      }
    ],
    stopsHeading: "Where to go",
    stops: [
      {
        name: "Crescent Moon Picnic Site",
        place: "West Sedona",
        text: "The famous view of Cathedral Rock, beside the creek. It has its own entrance fee.",
        destination: "Crescent Moon Picnic Site, Sedona, AZ"
      },
      {
        name: "Courthouse Butte Loop",
        place: "Village of Oak Creek",
        text: "Start from the southern lot, which is larger and fills later than the one nearest the rock.",
        destination: "Bell Rock Vista parking, Sedona, AZ"
      },
      {
        name: "Tlaquepaque",
        place: "Highway 179",
        text: "Park here once and walk to lunch, the galleries and the creek.",
        destination: "Tlaquepaque Arts and Shopping Village, 336 State Route 179, Sedona, AZ"
      },
      {
        name: "Chapel of the Holy Cross",
        place: "Chapel Road",
        text: "Open daily from 9, with the last visitors admitted around 4:45.",
        destination: "Chapel of the Holy Cross, 780 Chapel Rd, Sedona, AZ"
      }
    ],
    notes: [
      "Highway 89A is closed between Pine Flat Campground and the Oak Creek Vista overlook, with repairs expected to last through much of 2027. To reach Flagstaff, go back to Interstate 17.",
      "The West Fork trail is closed through February 28, 2027, and that date has been extended before.",
      "Many trailheads require a Red Rock Pass, sold at machines for $5 a day. A national parks pass is accepted at most of them."
    ],
    related: [
      "flagstaff-mountain-town",
      "ancient-civilizations-southwest",
      "best-desert-resorts-spas",
      "prescott-old-west"
    ]
  },
  'arizona-best-hiking-trails': {
    title: "A Sensible Guide to Hiking in Arizona",
    name: "Hiking in Arizona",
    category: "Outdoors",
    hero: "mcdowell",
    tagline: "When to go, what to carry and which trails to start with",
    lead: "Arizona has desert at 1,000 feet and tundra above 12,000, so there is good walking somewhere in the state on every day of the year. The skill lies in matching the place to the month. Get that right, start early, and carry enough water, and most of the danger you read about never comes up.",
    facts: [
      [
        "October to April",
        "Phoenix, Tucson and the low desert"
      ],
      [
        "June to October",
        "Flagstaff, the White Mountains and the Rim"
      ],
      [
        "Spring and fall",
        "Sedona and the Grand Canyon"
      ]
    ],
    sections: [
      {
        heading: "Choose by season",
        photo: "weavers",
        body: [
          "From late October to the middle of April the desert is at its best, with mornings in the forties and fifties and afternoons that hardly need a jacket. This is the time for the Superstitions, the McDowells and Saguaro National Park. March adds wildflowers after a wet winter, along with the biggest crowds of the year.",
          "By May the low country is too hot after nine in the morning, and the sensible move is uphill. Every thousand feet of elevation takes off three to five degrees. The Mogollon Rim is about two hours from Phoenix, the aspens on the San Francisco Peaks a little more, and in July both feel like another state."
        ]
      },
      {
        heading: "Heat, water and storms",
        photo: "saguarosunset",
        body: [
          "Heat catches out strong people as often as weak ones. On a warm day plan on a liter of water for every hour, drink before you are thirsty, and eat something salty. When half your water is gone, turn around, whatever the summit looks like. Phoenix closes its hardest trails from 8 a.m. to 5 p.m. under an extreme heat warning, and the closure is enforced.",
          "From the middle of June to the end of September, moisture from the south brings thunderstorms on many afternoons. On high ground the threat is lightning, so be off the ridges by noon. In canyons and washes it is flooding, which can arrive from a storm you never saw. If water is moving across the trail, do not cross it."
        ]
      },
      {
        heading: "Altitude, ice and animals",
        photo: "humphreys",
        body: [
          "Flagstaff and the South Rim are both close to 7,000 feet. People who left sea level that morning tend to notice it on the first hill. Take the first day slowly, drink more than usual, and leave Humphreys Peak until you have slept a night or two at elevation. In winter, shaded trails at the Grand Canyon hold ice for weeks, and strap-on spikes make the difference between a walk and a fall.",
          "Rattlesnakes are out in the warm months. They would rather be left alone, and nearly always are by people who watch where they put their hands and feet. Cholla cactus is a more common nuisance. Carry a comb, which is the best tool for flicking the pieces off."
        ]
      },
      {
        heading: "Permits, passes and parking",
        photo: "cathedral",
        body: [
          "Most trails in the state are free. Around Sedona many trailheads require a Red Rock Pass, which costs $5 a day, or a national parks pass displayed in the car. Maricopa County’s regional parks charge $10 per vehicle, and state parks charge between $10 and $20 at the places listed here. A few trips, Fossil Springs among them, need a permit reserved ahead of time.",
          "Parking is the real limit at popular places. Sedona runs free shuttles to its busiest trailheads from Thursday to Sunday, and daily in peak weeks, and the lots at Cathedral Rock and Soldier Pass are shut while the buses are running. At the Grand Canyon the South Kaibab trailhead can only be reached by shuttle. Everywhere else, arrive before eight."
        ]
      }
    ],
    stopsHeading: "Four good places to start",
    stops: [
      {
        name: "Gateway Loop",
        place: "Scottsdale",
        text: "Four and a half miles through classic desert with one steady climb. The trailhead has water, shade and restrooms, so it is an easy first morning.",
        destination: "18333 N Thompson Peak Pkwy, Scottsdale, AZ 85255",
        to: "/trails/gateway-loop"
      },
      {
        name: "Bell Rock and Courthouse Butte",
        place: "Sedona",
        text: "A nearly level circuit around two of the great red buttes. Most of the people stay at the front, and the back is peaceful.",
        destination: "Bell Rock Vista parking, State Route 179, Sedona, AZ 86351",
        to: "/trails/bell-rock-courthouse"
      },
      {
        name: "Valley View Overlook",
        place: "Tucson",
        text: "Less than a mile in all, ending above thousands of saguaros. Go in the hour before sunset and stay until the light has gone.",
        destination: "Valley View Trailhead, Bajada Loop Dr, Tucson, AZ 85743",
        to: "/trails/valley-view-overlook"
      },
      {
        name: "Ooh Aah Point",
        place: "Grand Canyon",
        text: "The best short walk below the rim. It takes about two hours, and most of that is spent climbing back up.",
        destination: "South Kaibab Trailhead, Yaki Point Rd, Grand Canyon Village, AZ 86023",
        to: "/trails/south-kaibab-ooh-aah"
      }
    ],
    notes: [
      "Tell somebody where you are going and when you expect to be back. Phones do not work in many canyons, including some that are close to Phoenix.",
      "Trails close at short notice for fire, floods and repairs. Our trail directory marks closures every day, and the land manager always has the final word."
    ],
    related: [
      "sedona-red-rocks",
      "flagstaff-mountain-town",
      "ancient-civilizations-southwest",
      "route-66-through-arizona"
    ]
  },
};
