import type { Story } from './articles';

// Visitor information, meetings, travel trade and the about page. Checked in December 2026.
// Addresses, telephone numbers and opening hours need rechecking along with the articles.

export const TOURIST_INFO: Story = {
  title: "What to Know Before You Come to Arizona",
  name: "Visitor information",
  hero: "saguaroeast",
  tagline: "Getting here, driving, weather, tribal land and where to ask for help",
  lead: "You will almost certainly want a car, you will want more water than you are used to carrying, and you should decide on your season before you decide on anything else. The rest of what a first-time visitor needs to know is on this page, along with the telephone numbers worth saving.",
  facts: [
    [
      "Emergency",
      "911"
    ],
    [
      "Road conditions",
      "511 or az511.gov"
    ],
    [
      "Shelters and cooling centers",
      "211"
    ],
    [
      "Poison control, including snakebite",
      "1-800-222-1222"
    ],
    [
      "Local time",
      "Mountain Standard, all year"
    ]
  ],
  sections: [
    {
      heading: "Arriving and getting around",
      photo: "skyharbor",
      body: [
        "Most visitors land at Phoenix Sky Harbor, which has nonstop flights to more than 140 places and sits ten minutes from downtown. The free Sky Train runs day and night from the terminals to the rental car center and to the light rail station at 44th Street. Tucson has its own smaller airport, a better choice if your trip is mostly in the south, and Allegiant and Sun Country fly to Phoenix-Mesa Gateway in the East Valley.",
        "Light rail covers downtown Phoenix, Tempe and Mesa well, and it will do for a weekend built around a ballgame or a museum. It does not go to Scottsdale. For everything else you need to drive, and the distances are real. Flagstaff is about two and a half hours from Phoenix, the Grand Canyon three and a half, and Monument Valley more than five."
      ]
    },
    {
      heading: "On the road",
      photo: "monumentvalley",
      body: [
        "Holding a phone while driving is against the law throughout the state. Fill the tank before you leave a town in the north or the far south, since the next station may be 60 miles away. Cattle and elk wander onto rural highways after dark, which is a good reason to finish long drives by sunset.",
        "In summer a wall of dust can cross the interstate with very little warning. If you are caught in one, pull off the pavement as far as you can, turn off all your lights, set the brake and take your foot off the pedal, so that nobody follows your tail lights off the road. Never drive around a barricade at a flooded crossing. Besides the danger, the law allows the cost of the rescue to be charged to you."
      ]
    },
    {
      heading: "Weather, and what to bring",
      photo: "lightning",
      body: [
        "Arizona has two climates at any given moment. In January it can be 67 degrees in Phoenix while Flagstaff is shoveling snow, and in July Phoenix passes 105 on most days while Flagstaff stays in the low 80s. Look up each place you plan to stay, and pack for all of them. The desert also cools quickly after sunset, so a jacket is useful for ten months of the year.",
        "Bring a hat with a real brim, sunscreen and a large water bottle, whatever the season. If you are coming between the middle of June and the end of September, expect thunderstorms in the afternoon and plan outdoor hours for the morning."
      ]
    },
    {
      heading: "On tribal land",
      photo: "monumentsnow",
      body: [
        "More than a quarter of Arizona belongs to tribal nations, and each has its own government and its own rules. On the Navajo Nation drones are prohibited, bringing alcohol is not permitted, and hiking away from the main viewpoints generally needs a permit or a guide. On Hopi land, photography, recording and sketching in the villages are not allowed at all.",
        "Ask before you take anybody’s picture, stay out of ceremonies unless you have been invited, and leave pottery and stones where they lie. Clocks need watching too. The Navajo Nation changes to daylight time from March to November and the rest of Arizona does not, so for much of the year Monument Valley is an hour ahead of Phoenix."
      ]
    },
    {
      heading: "Visiting with a wheelchair",
      photo: "southrim",
      body: [
        "The Grand Canyon is easier than many people suppose. Long paved stretches of the Rim Trail are suitable for wheelchairs, including the mile or so between the Yavapai Geology Museum and the village, and all the park’s shuttle buses have ramps. Ask at an entrance station for a scenic drive accessibility permit, which opens some roads that are otherwise closed to cars.",
        "In Phoenix, light rail trains board level with the platform. The Desert Botanical Garden, the Heard Museum and the Musical Instrument Museum are all comfortable to get around. United States residents with a permanent disability can get a free lifetime pass to national parks and other federal land."
      ]
    }
  ],
  stopsHeading: "Visitor centers",
  stops: [
    {
      name: "Phoenix",
      place: "125 N 2nd Street, Suite 120",
      text: "Visit Phoenix runs this office downtown, a few steps from the convention center. It keeps weekday hours. Telephone 877-225-5749.",
      destination: "125 N 2nd St, Phoenix, AZ 85004"
    },
    {
      name: "Tucson",
      place: "115 N Church Avenue",
      text: "In the old Pima County Courthouse, which is worth seeing for its tiled dome alone. Listed as open daily from 10 to 5. Telephone 800-638-8350.",
      destination: "115 N Church Ave, Tucson, AZ 85701"
    },
    {
      name: "Sedona",
      place: "331 Forest Road",
      text: "In Uptown, with trail maps and Red Rock Passes for sale. Open daily from 8:30 to 5. Telephone 928-282-7722.",
      destination: "331 Forest Rd, Sedona, AZ 86336"
    },
    {
      name: "Flagstaff",
      place: "1 E Route 66",
      text: "Inside the working railroad station. Open from 8 to 5, and from 9 to 4 on Sundays. Telephone 928-213-2951.",
      destination: "1 E Route 66, Flagstaff, AZ 86001"
    },
    {
      name: "Grand Canyon",
      place: "South Rim, near Mather Point",
      text: "Park here and take the shuttle everywhere else. Rangers can tell you which trails are icy and which have water. Telephone 928-638-7888.",
      destination: "Grand Canyon Visitor Center, Grand Canyon Village, AZ 86023"
    },
    {
      name: "Mesa",
      place: "1 N Macdonald",
      text: "The Visit Mesa office, close to the Main Street light rail stops. Call before you make a special trip. Telephone 480-827-4700.",
      destination: "1 N Macdonald, Mesa, AZ 85201"
    }
  ],
  notes: [
    "The visitor center in Scottsdale was listed as closing for good in January 2025. Older guidebooks still send people there.",
    "Sales tax is added at the register and comes to between 8 and 10 percent in the larger cities. Hotel rooms and rental cars carry extra taxes, so look at the full total when you compare prices.",
    "If you are arriving without a car, Amtrak stops daily in Flagstaff and three times a week in Tucson and Maricopa. There is no passenger train to Phoenix itself."
  ]
};

export const MEETINGS: Story = {
  title: "Where to Hold a Meeting in Arizona",
  name: "Meetings",
  hero: "convention",
  tagline: "Convention halls, resorts and the best months to book them",
  lead: "Large conventions go to downtown Phoenix, and smaller groups usually do better at a resort in Scottsdale or a hotel in Tucson. The season matters as much as the building. A room that is hard to get in March may be half empty in July, and the weather explains why.",
  facts: [
    [
      "Largest venue",
      "Phoenix Convention Center"
    ],
    [
      "Busiest season",
      "January through April"
    ],
    [
      "Nearest airport",
      "Phoenix Sky Harbor, ten minutes from downtown"
    ]
  ],
  sections: [
    {
      heading: "Downtown Phoenix",
      photo: "orpheum",
      body: [
        "The Phoenix Convention Center has roughly 900,000 square feet to rent in three buildings, with 99 meeting rooms. Light rail stops outside, the ballpark and the arena are a short walk away, and a delegate can go from the airport to a hotel lobby without getting into a car. The city estimated the center’s economic impact at $453.7 million in 2025.",
        "Hotel rooms are the limit. City leaders have talked about adding a hotel and more exhibition space, but nothing had been approved when we checked. For a very large group, hold room blocks early and expect to run buses."
      ]
    },
    {
      heading: "Scottsdale and the resorts",
      photo: "phoenician",
      body: [
        "For a group of 30 to 1,000, a resort puts everything in one place. The Phoenician, the Fairmont Scottsdale Princess, the JW Marriott Camelback Inn and the Westin Kierland all have ballrooms, outdoor terraces and golf within reach, and people tend to stay an extra night. The Arizona Biltmore in Phoenix offers the same with a building that is an attraction in itself.",
        "Prices are highest from the middle of January to the middle of April, when the golf tournament, the car auctions and spring training all compete for the same rooms. November and early December have similar weather and more space."
      ]
    },
    {
      heading: "Tucson",
      photo: "tucson",
      body: [
        "The Tucson Convention Center has about 233,000 square feet, including an arena with nearly 9,000 seats, and was renovated in stages through 2024. The restaurants of Congress Street are a few blocks north, and the streetcar connects it with the university.",
        "Several resorts in the foothills suit retreats that want quiet. Tucson is about an hour and three quarters from Sky Harbor by car, or you can fly directly into the city’s own airport."
      ]
    }
  ],
  stopsHeading: "Venues to call first",
  stops: [
    {
      name: "Phoenix Convention Center",
      place: "100 N 3rd Street, Phoenix",
      text: "Three buildings in the middle of downtown, with light rail at the door.",
      destination: "100 N 3rd St, Phoenix, AZ 85004"
    },
    {
      name: "Tucson Convention Center",
      place: "260 S Church Avenue, Tucson",
      text: "Exhibit halls, a ballroom, an arena and a music hall on one site.",
      destination: "260 S Church Ave, Tucson, AZ 85701"
    },
    {
      name: "Mesa Convention Center",
      place: "263 N Center Street, Mesa",
      text: "A mid-sized hall beside an amphitheater, close to downtown Mesa and its light rail stops.",
      destination: "263 N Center St, Mesa, AZ 85201"
    },
    {
      name: "Renaissance Phoenix Glendale",
      place: "9495 W Coyotes Boulevard, Glendale",
      text: "A large conference hotel within walking distance of State Farm Stadium.",
      destination: "9495 W Coyotes Blvd, Glendale, AZ 85305"
    }
  ],
  notes: [
    "Visit Phoenix, Experience Scottsdale and Visit Tucson all help planners find dates and room blocks at no charge. We publish a guide and do not book venues.",
    "If any part of your program is outdoors between June and September, plan it for early morning and have a room ready in case of a storm."
  ]
};

export const TRAVEL_TRADE: Story = {
  title: "Arizona for Travel Professionals",
  name: "Travel trade",
  hero: "horseshoe",
  tagline: "Permits, seasons, routes and whom to contact",
  lead: "If you are putting together a group trip to Arizona, a few things can upset it: a permit nobody mentioned, a closed road, or a canyon that only takes guided parties. We have set out the ones that come up most, with the state figures that clients tend to ask for.",
  facts: [
    [
      "Overnight visitors, 2024",
      "41.2 million from the U.S."
    ],
    [
      "Direct travel spending, 2024",
      "$29.7 billion"
    ],
    [
      "Grand Canyon visits, 2025",
      "4.43 million"
    ],
    [
      "National parks",
      "Four, with Chiricahua added in October 2026"
    ]
  ],
  sections: [
    {
      heading: "Permits and guides",
      photo: "antelope",
      body: [
        "Commercial tours need a Commercial Use Authorization to enter Grand Canyon National Park, and the application should go in well ahead of the trip. Other parks have their own rules, so ask each one. Antelope Canyon can be visited only with an authorized Navajo guide, and groups should reserve several months in advance for spring and fall.",
        "Monument Valley is a Navajo tribal park, not a national park, and federal passes are not valid there. Most of the back country can be seen only with a guide. That is an advantage for a group, because the guides are from the valley and know its stories."
      ]
    },
    {
      heading: "When to send people",
      photo: "springtraining",
      body: [
        "The desert season runs from October through April and is most expensive in February and March, when spring training fills hotels all over the Valley. October, November and early December are easier to book and just as pleasant. In summer, resort prices fall a long way, and a group that stays by the pool until evening can do very well.",
        "For the Grand Canyon and Sedona, April, May, September and October are the strongest months and also the fullest. The North Rim is open only from the middle of May to the middle of October, and its lodge was destroyed by fire in 2025, so there is nowhere to stay inside the park on that side."
      ]
    },
    {
      heading: "Routes that work",
      photo: "route66",
      body: [
        "A first visit of six or seven days fits together as a loop: Phoenix or Scottsdale, Sedona, the Grand Canyon, Page and Monument Valley, then back through Flagstaff. Allow two nights in at least two of those places, because one-night stops wear a group out quickly.",
        "For people who have already seen the canyon, go south. Tucson, San Xavier, Tombstone, Bisbee and Chiricahua make five unhurried days, and Verde Valley or Willcox wineries can be added to either end. Groups that like old roads can use Route 66 between Seligman and Oatman, though the last few miles into Oatman are too tight for a full-size coach."
      ]
    }
  ],
  stopsHeading: "Good bases for a group",
  stops: [
    {
      name: "Scottsdale",
      place: "Resorts and golf",
      text: "The widest choice of large hotels, twenty to thirty minutes from Sky Harbor.",
      destination: "Old Town Scottsdale, Scottsdale, AZ 85251",
      to: "/explore/city/scottsdale"
    },
    {
      name: "Tucson",
      place: "Food and the desert",
      text: "Two halves of Saguaro National Park, the mission and a strong restaurant city.",
      destination: "Downtown Tucson, AZ 85701",
      to: "/explore/city/tucson"
    },
    {
      name: "Flagstaff",
      place: "The north",
      text: "An hour and a half from the South Rim, with hotels for every budget and cool summers.",
      destination: "1 E Route 66, Flagstaff, AZ 86001",
      to: "/articles/flagstaff-mountain-town"
    },
    {
      name: "Sedona",
      place: "Red rock",
      text: "Beautiful and busy. Coaches should confirm parking with each hotel before arrival.",
      destination: "331 Forest Rd, Sedona, AZ 86336",
      to: "/articles/sedona-red-rocks"
    }
  ],
  notes: [
    "The Arizona Office of Tourism has a travel trade department that arranges familiarization trips and sales missions. Its office is at 100 N 7th Avenue, Suite 400, in Phoenix, and its site is tourism.az.gov. Come See Arizona is a private guide and has no connection with the state.",
    "Highway 89A between Sedona and Flagstaff is closed in Oak Creek Canyon through much of 2027. Coaches should use Interstate 17 and Highway 179.",
    "Visitor and spending figures are from the Arizona Office of Tourism, and the spending figure is preliminary. Park visits are from the National Park Service."
  ]
};

export const ABOUT: Story = {
  title: "About Come See Arizona",
  name: "About this site",
  hero: "canyonstorm",
  tagline: "Who publishes it, how it is made and what we leave out",
  lead: "Come See Arizona is a guide to visiting the state and to living in it. It is published by Incyte Realty, a real estate brokerage in the Phoenix area led by Frank Vazquez, who has personally sold 2,688 homes across the Valley.",
  facts: [
    [
      "Publisher",
      "Incyte Realty"
    ],
    [
      "Communities covered",
      "42 cities in three counties"
    ],
    [
      "Paid listings",
      "None"
    ],
    [
      "Corrections",
      "info@comeseearizona.com"
    ]
  ],
  sections: [
    {
      heading: "Why a brokerage publishes a travel guide",
      photo: "phoenix",
      body: [
        "People often move to Arizona because of a vacation. They come for a week in February, notice what the weather is like, and begin to wonder. We would like to be useful to them at both stages, first with an honest guide to where to go, and later with a clear picture of the towns they are thinking about.",
        "Nobody has to buy a house to use it. If you only want to know when the wildflowers bloom or whether a trail is open, that is what most of these pages are for."
      ]
    },
    {
      heading: "How it is put together",
      photo: "taliesin",
      body: [
        "AI tools help us research and write this guide. Hours, prices and closures are checked against official sources where we can find them, and the pages say when that was done. Mistakes still get through, and businesses change without notice, so call ahead if a trip depends on something.",
        "City home prices come from an automated search of published reports and are approximate. We do not give prices for neighborhoods or ZIP codes, because we do not have a source for them that we trust. Every photograph is a real one, credited to the person who took it."
      ]
    },
    {
      heading: "What you will not find",
      photo: "sanxavier",
      body: [
        "No business can pay to appear here or to be described more kindly. We do not publish star ratings, and we do not have an arrangement with the hotels and restaurants we mention.",
        "You will also not find our opinion on which neighborhoods are safe, which schools are good or what sort of person belongs in a place. Fair housing law is strict about that, and rightly so. We point to the official figures and leave the judgment to you."
      ]
    }
  ],
  stopsHeading: "",
  stops: [],
  notes: [
    "We have no connection with the Arizona Office of Tourism, which runs the state’s official travel site.",
    "If you find an error, write to info@comeseearizona.com with the address of the page and tell us what is wrong."
  ]
};
