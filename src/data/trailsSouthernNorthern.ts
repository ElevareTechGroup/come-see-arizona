import type { Trail } from './trails';

export const TRAILS_SOUTHERN_NORTHERN: Trail[] = [
  {
    slug: 'seven-falls-sabino',
    name: "Seven Falls by the Bear Canyon Trail",
    region: "Tucson",
    distance: "About 8.5 miles round trip",
    elevationGain: "About 950 ft",
    difficulty: "Moderate",
    estimatedTime: "4 to 5 hours",
    dogFriendly: false,
    fee: "$8 per vehicle",
    trailheadAddress: "5700 N Sabino Canyon Rd, Tucson, AZ 85750",
    bestSeason: "November through April",
    lead: "A canyon hike outside Tucson that crosses a creek again and again on its way to a staircase of waterfalls and pools.",
    body: [
      "The falls drop through a curve in Bear Canyon, one below another, into basins of pale banded rock. After winter rain or when snow is melting on Mount Lemmon they are loud enough to hear from the trail. By May there may be only a trickle and some still, green pools.",
      "Getting there is half the pleasure. The trail crosses the creek seven times, and if the water is high your feet will be wet all day. An electric shuttle from the visitor center can shorten the walk by about three miles, though it does not always run, so ask when you arrive."
    ],
    tips: [
      "Do not cross if the water is fast or above your knees. Floods here have killed people.",
      "The rock beside the pools is very slippery."
    ],
    nearbyTrailSlugs: [
      "romero-pools",
      "finger-rock",
      "tumamoc-hill",
      "wasson-peak"
    ]
  },
  {
    slug: 'romero-pools',
    name: "Romero Canyon Trail to Romero Pools",
    region: "Tucson",
    distance: "5.6 miles round trip",
    elevationGain: "900 ft",
    difficulty: "Moderate",
    estimatedTime: "3 to 4 hours",
    dogFriendly: false,
    dogNote: "Dogs may go only as far as Montrose Pools, near the start. Beyond that is a protected area for bighorn sheep.",
    fee: "$10 for one person in a vehicle, $20 for two to four",
    trailheadAddress: "Catalina State Park, 11570 N Oracle Rd, Tucson, AZ 85737",
    bestSeason: "October through April",
    lead: "A climb over a dry ridge in the Santa Catalinas that drops without warning to a chain of pools in the rock.",
    body: [
      "It begins with a wide, flat mile across the park and a wade or a hop over a wash. Then the trail tightens and climbs a rocky shoulder with no shade, looking back over Oro Valley. Just as you begin to doubt that there could be water anywhere, it goes over the top and you can hear it.",
      "The pools collect among smooth boulders in the canyon below. They are at their best from January to March and may be nearly dry by early summer. Find a flat rock, take your boots off, and allow plenty of time for the climb back out."
    ],
    tips: [
      "Start before nine if you plan to go in April or October.",
      "There is no shade between the wash and the canyon. Two liters of water each is a sensible minimum."
    ],
    alert: "Crews are building a new wash crossing on the park entrance road, with work expected to last until May 2027. Call 520-628-5798 to ask about access.",
    nearbyTrailSlugs: [
      "seven-falls-sabino",
      "finger-rock",
      "tumamoc-hill",
      "wasson-peak"
    ]
  },
  {
    slug: 'finger-rock',
    name: "Finger Rock Trail to Mount Kimball",
    region: "Tucson",
    distance: "About 10 miles round trip",
    elevationGain: "More than 4,000 ft",
    difficulty: "Very Hard",
    estimatedTime: "7 to 9 hours",
    dogFriendly: false,
    dogNote: "Dogs are banned all year in this part of the Pusch Ridge Wilderness.",
    fee: "Free",
    trailheadAddress: "Finger Rock Trailhead, N Alvernon Way, Tucson, AZ 85718",
    bestSeason: "October through April",
    lead: "A tremendous climb from the edge of Tucson’s suburbs to a pine-covered summit, past the stone finger that points over the city.",
    body: [
      "The first mile is flat and flowery and gives no hint of what is coming. At Finger Rock Spring the trail turns upward and stays that way for four miles, from saguaros through grass and oak to the first tall pines. It is like walking from Mexico to Canada in a morning, with the bill presented to your legs.",
      "Few people need to go all the way. Linda Vista Saddle, about three miles up, has one of the great views in southern Arizona and makes a strong half-day hike by itself. Mount Kimball, at 7,257 feet, is for those with time, fitness and at least four liters of water."
    ],
    tips: [
      "From January 1 to April 30 you must stay within 400 feet of the trail, to protect bighorn sheep with lambs.",
      "The small county lot fills on weekend mornings."
    ],
    nearbyTrailSlugs: [
      "seven-falls-sabino",
      "romero-pools",
      "tumamoc-hill",
      "wasson-peak"
    ]
  },
  {
    slug: 'tumamoc-hill',
    name: "Tumamoc Hill",
    region: "Tucson",
    distance: "3 miles round trip",
    elevationGain: "About 700 ft",
    difficulty: "Moderate",
    estimatedTime: "1 to 1.5 hours",
    dogFriendly: false,
    fee: "Free",
    trailheadAddress: "W Anklam Rd, across from St. Mary’s Hospital, Tucson, AZ 85745",
    bestSeason: "All year, before sunrise or after sunset in summer",
    lead: "A paved road closed to cars, climbing steeply to the best view of Tucson, and walked by what seems to be the entire city.",
    body: [
      "Go at six in the morning or seven at night and you will meet grandparents, nursing students, runners and people carrying babies, all going up the same hill. A greeting is customary. The road is smooth, the grade is honest, and the last section is steeper than anything before it.",
      "Scientists have been studying the desert here since 1903, and some of the plots they marked out then are still being measured. The O’odham, whose ancestors built terraces on the summit long before the city existed, named the hill for the horned lizard. Stay on the pavement and you will be helping both."
    ],
    tips: [
      "The hill is open to walkers from 4 a.m. to 10 p.m. Bring a light after dark.",
      "Park along Anklam Road, and read the signs, since some spaces belong to the hospital."
    ],
    nearbyTrailSlugs: [
      "wasson-peak",
      "valley-view-overlook",
      "seven-falls-sabino",
      "romero-pools"
    ]
  },
  {
    slug: 'wasson-peak',
    name: "Wasson Peak by King Canyon",
    region: "Tucson",
    distance: "About 7 miles round trip",
    elevationGain: "About 1,850 ft",
    difficulty: "Moderate to Hard",
    estimatedTime: "4 to 5 hours",
    dogFriendly: false,
    fee: "$25 per vehicle, good for seven days",
    trailheadAddress: "King Canyon Trailhead, N Kinney Rd, Tucson, AZ 85743",
    bestSeason: "October through April",
    lead: "The highest point in the Tucson Mountains is reached by a good trail through the western half of Saguaro National Park.",
    body: [
      "King Canyon is rich in saguaros and in history. The trail begins as an old mining road, and a detour along the wash passes rock carvings made by the Hohokam. Higher up, wire fences surround a couple of open shafts from the copper years. Keep well away from them, and keep children closer.",
      "From a saddle the path climbs a ridge in tight switchbacks to the summit at 4,687 feet. Tucson is on one side and the empty Avra Valley on the other. For a longer day, come down by the Hugh Norris Trail and close the loop on the Gould Mine Trail."
    ],
    tips: [
      "The trailhead is across the road from the Arizona-Sonora Desert Museum. See the museum in the morning and hike another day, because each deserves its own.",
      "There is no water on the route."
    ],
    nearbyTrailSlugs: [
      "valley-view-overlook",
      "tumamoc-hill",
      "tanque-verde-ridge",
      "seven-falls-sabino"
    ]
  },
  {
    slug: 'valley-view-overlook',
    name: "Valley View Overlook Trail",
    region: "Tucson",
    distance: "0.8 miles round trip",
    elevationGain: "Less than 100 ft",
    difficulty: "Easy",
    estimatedTime: "30 minutes",
    dogFriendly: false,
    fee: "$25 per vehicle, good for seven days",
    trailheadAddress: "Valley View Trailhead, Bajada Loop Dr, Tucson, AZ 85743",
    bestSeason: "All year, early or late in summer",
    lead: "A short stroll to a ridge above one of the densest stands of saguaros anywhere, and the best half hour in the western park.",
    body: [
      "The path leaves the Bajada Loop, a graded dirt road that most cars can drive, dips through two small washes and rises to a bench. Below you the cactus goes on for miles, thousands of them, each with its own shape, down to the floor of the Avra Valley.",
      "Come in the hour before sunset. The low light catches the spines so that every saguaro has a bright outline, and when the sun is gone the coyotes generally have something to say about it. In late May you may still see white flowers on the tips of the arms."
    ],
    tips: [
      "Bajada Loop Drive is unpaved. Go slowly and check at the visitor center after rain.",
      "Signal Hill, a little farther along the loop, has dozens of petroglyphs and is also a short walk."
    ],
    nearbyTrailSlugs: [
      "wasson-peak",
      "tumamoc-hill",
      "romero-pools",
      "seven-falls-sabino"
    ]
  },
  {
    slug: 'tanque-verde-ridge',
    name: "Tanque Verde Ridge Trail",
    region: "Tucson",
    distance: "About 18 miles round trip to the peak",
    elevationGain: "More than 4,000 ft",
    difficulty: "Very Hard",
    estimatedTime: "10 hours or more, or an overnight trip",
    dogFriendly: false,
    fee: "$25 per vehicle, good for seven days",
    trailheadAddress: "Javelina Picnic Area, Saguaro National Park East, Tucson, AZ 85748",
    bestSeason: "October through April",
    lead: "A long ridge that starts among saguaros and finishes in the forest. Walk a mile or two of it for the view, or give it two days.",
    body: [
      "The trail gains the crest within the first mile and then follows it east into the Rincon Mountains, with Tucson on the left and empty hills on the right. As a short outing it is excellent. Go up for an hour, find a boulder with a view, and come back down for lunch.",
      "The complete climb to Tanque Verde Peak, at 7,049 feet, is about nine miles each way and is one of the most demanding days in the area. Many people break it at Juniper Basin, a campground around seven miles in, which needs a permit reserved in advance."
    ],
    tips: [
      "Water at Juniper Basin comes and goes with the season. Ask a ranger, and assume there is none.",
      "Dogs are not allowed on park trails."
    ],
    nearbyTrailSlugs: [
      "seven-falls-sabino",
      "wasson-peak",
      "finger-rock",
      "romero-pools"
    ]
  },
  {
    slug: 'humphreys-peak',
    name: "Humphreys Peak Trail",
    region: "Flagstaff",
    distance: "About 10 miles round trip",
    elevationGain: "About 3,400 ft",
    difficulty: "Very Hard",
    estimatedTime: "7 to 9 hours",
    dogFriendly: true,
    dogNote: "Leashed dogs are allowed, though the sharp volcanic rock near the top is hard on their feet.",
    fee: "Free",
    trailheadAddress: "Arizona Snowbowl, 9300 N Snowbowl Rd, Flagstaff, AZ 86001",
    bestSeason: "Late June through early October",
    lead: "The walk to the highest point in Arizona, 12,633 feet above the sea, starts in a ski area meadow and finishes in thin air.",
    body: [
      "For the first three and a half miles you climb through spruce, fir and aspen, on a path full of roots. Then the trees shrink and stop. At the saddle, around 11,800 feet, you step into the wind and see the final ridge ahead, a mile of loose volcanic rock with three false summits to test your temper.",
      "On a clear day you can pick out the Grand Canyon to the north. The mountain is sacred to more than a dozen tribes, among them the Hopi and the Navajo, and a rare plant found nowhere else grows in the tundra near the top. Both are good reasons to keep to the trail."
    ],
    tips: [
      "From July through mid-September, storms form most afternoons. Be off the ridge by noon.",
      "If you have come straight from Phoenix, spend a night in Flagstaff first. Altitude sickness spoils more of these hikes than tired legs do."
    ],
    nearbyTrailSlugs: [
      "kachina-trail",
      "walnut-canyon",
      "cathedral-rock",
      "devils-bridge"
    ]
  },
  {
    slug: 'kachina-trail',
    name: "Kachina Trail",
    region: "Flagstaff",
    distance: "About 10 miles round trip",
    elevationGain: "About 1,400 ft",
    difficulty: "Moderate",
    estimatedTime: "5 to 6 hours",
    dogFriendly: true,
    fee: "Free",
    trailheadAddress: "Arizona Snowbowl, N Snowbowl Rd, Flagstaff, AZ 86001",
    bestSeason: "June through October",
    lead: "A long, shady traverse of the San Francisco Peaks through some of the largest aspen groves in Arizona.",
    body: [
      "Instead of heading for the top, this trail runs along the southern side of the mountain at around 9,000 feet, in and out of aspen, fir and meadows full of ferns. In July it is the coolest walk within three hours of Phoenix. In the first half of October the leaves turn, and half of Flagstaff is here.",
      "It is five miles to the far end. There is no need to go that far, because the best groves begin within the first two. Remember that the way out is mostly downhill, so the return takes longer."
    ],
    tips: [
      "On fall weekends the road to Snowbowl backs up. Go midweek, or be parked by eight.",
      "There is usually snow on the trail from about November into May."
    ],
    nearbyTrailSlugs: [
      "humphreys-peak",
      "walnut-canyon",
      "cathedral-rock",
      "devils-bridge"
    ]
  },
  {
    slug: 'walnut-canyon',
    name: "Island Trail, Walnut Canyon",
    region: "Flagstaff",
    distance: "1 mile round trip",
    elevationGain: "185 ft, by 240 steps",
    difficulty: "Moderate",
    estimatedTime: "1 hour",
    dogFriendly: false,
    fee: "About $25 per vehicle, cards only",
    trailheadAddress: "Walnut Canyon National Monument, 3 Walnut Canyon Rd, Flagstaff, AZ 86004",
    bestSeason: "April through November",
    lead: "Two hundred and forty steps go down into a canyon where Sinagua families built their houses under the ledges some 800 years ago.",
    body: [
      "The path makes a circle around a rock island in a bend of the canyon and passes 25 rooms. You walk where the residents walked, close enough to see soot on the ceilings. Across the gap are many more dwellings, and it dawns on you that this was a neighborhood, with people calling to one another over the drop.",
      "Notice how the plants change as you go around. The side that faces the sun has yucca and cactus, and the shady side has fir trees. The people who lived here made use of both. The way out is the same 240 steps at nearly 7,000 feet, so take it slowly."
    ],
    tips: [
      "The Rim Trail is short, mostly level and also has good views. Leashed pets are allowed on that one.",
      "The monument opens at 9 a.m. and closes at 5 p.m. The gate to the Island Trail shuts an hour earlier."
    ],
    alert: "The Island Trail closes when there is snow or ice on the steps, and in high fire danger. Call 928-526-3367 on the morning of your visit.",
    nearbyTrailSlugs: [
      "kachina-trail",
      "humphreys-peak",
      "cathedral-rock",
      "devils-bridge"
    ]
  },
  {
    slug: 'lava-river-cave',
    name: "Lava River Cave",
    region: "Flagstaff",
    distance: "About 1.5 miles round trip, underground",
    elevationGain: "Little, after a rocky climb down",
    difficulty: "Moderate",
    estimatedTime: "1 to 2 hours",
    dogFriendly: false,
    fee: "Free",
    trailheadAddress: "Lava River Cave, Forest Road 171B, Flagstaff, AZ 86001",
    bestSeason: "May through October",
    lead: "A tunnel left by a river of molten rock, nearly a mile long, completely dark and close to freezing even in July.",
    body: [
      "About 700,000 years ago lava poured from a vent near here. The surface cooled into a crust, the rest drained away, and what remained was a tube tall enough in places for a two-story house. You can see ripples in the floor where the flow slowed, and marks along the wall that show how high it ran.",
      "You get in by climbing down a pile of boulders, often icy near the entrance. After that the going is uneven but not hard, apart from one stretch where the ceiling drops to about three feet. At the far end, turn off every light for a minute. You will not have seen dark like it."
    ],
    tips: [
      "It is between 35 and 45 degrees inside. Take a jacket, a helmet if you have one, and at least two lights for each person.",
      "The forest roads close in winter. Never build a fire, leave trash or mark the walls."
    ],
    nearbyTrailSlugs: [
      "humphreys-peak",
      "walnut-canyon",
      "cathedral-rock",
      "devils-bridge"
    ]
  },
  {
    slug: 'fossil-springs',
    name: "Fossil Springs by the Bob Bear Trail",
    region: "Flagstaff",
    distance: "About 8 miles round trip",
    elevationGain: "1,500 ft, all on the way out",
    difficulty: "Hard",
    estimatedTime: "5 to 7 hours",
    dogFriendly: true,
    fee: "Permit required April 1 through October 1",
    trailheadAddress: "Bob Bear Trailhead, Forest Road 708, Strawberry, AZ 85544",
    bestSeason: "October, April and May",
    lead: "A hot, steep canyon trail near Strawberry leads to springs that pour out thousands of gallons a minute of clear blue-green water.",
    body: [
      "The hike is upside down. You go down for four miles, cooled by the thought of the water, and then climb 1,500 feet in the afternoon sun to get back to the car. People underestimate this every summer, and the county’s rescue teams know the trail well.",
      "The reward is an oasis. Minerals in the water coat everything they touch, building pale ledges and basins, and the creek below was restored to its full flow in 2005 after a century of being piped to a power plant. It is now one of only two federally protected wild and scenic rivers in Arizona."
    ],
    tips: [
      "The permit for this trailhead is reserved in advance at recreation.gov. It is separate from the one for the canyon.",
      "Carry at least a gallon of water per person in warm weather, and save half of it for the climb."
    ],
    alert: "Permit season runs from April 1 to October 1. A landslide has closed Fossil Creek Road on the Camp Verde side, and the road below the Strawberry trailhead is closed to cars for years to come. Call 928-226-4611.",
    nearbyTrailSlugs: [
      "humphreys-peak",
      "walnut-canyon",
      "cathedral-rock",
      "devils-bridge"
    ]
  },
  {
    slug: 'south-kaibab-ooh-aah',
    name: "South Kaibab Trail to Ooh Aah Point",
    region: "Grand Canyon",
    distance: "1.8 miles round trip",
    elevationGain: "790 ft, on the way back",
    difficulty: "Moderate",
    estimatedTime: "1.5 to 2 hours",
    dogFriendly: false,
    fee: "$35 per vehicle, good for seven days",
    trailheadAddress: "South Kaibab Trailhead, Yaki Point Rd, Grand Canyon Village, AZ 86023",
    bestSeason: "March through May, and September through November",
    lead: "The shortest walk that takes you properly inside the Grand Canyon, down a ridge trail to a bend with nothing in front of it but air.",
    body: [
      "Most visitors look at the canyon. This lets you be in it. The trail goes over the rim in a set of tight, walled switchbacks known as the Chimney, then runs along the face of a cliff until it turns a corner at Ooh Aah Point. The name is painted on a small sign, and it is an accurate transcript.",
      "Sunrise is the time to be there, and the early shuttle will get you to the trailhead for it. Allow twice as long to climb back as you took to go down. In winter the upper switchbacks are often solid ice, and the shops in the village sell traction devices for your boots."
    ],
    tips: [
      "You cannot park at this trailhead. Take the shuttle from the visitor center.",
      "There is no water on the trail, and the supply at the trailhead has been unreliable. Fill up before you board the bus."
    ],
    nearbyTrailSlugs: [
      "bright-angel-indian-garden",
      "rim-trail",
      "north-kaibab-coconino",
      "humphreys-peak"
    ]
  },
  {
    slug: 'bright-angel-indian-garden',
    name: "Bright Angel Trail to Havasupai Gardens",
    region: "Grand Canyon",
    distance: "9 miles round trip",
    elevationGain: "About 3,040 ft, on the way back",
    difficulty: "Very Hard",
    estimatedTime: "6 to 9 hours",
    dogFriendly: false,
    fee: "$35 per vehicle, good for seven days",
    trailheadAddress: "Bright Angel Trailhead, Grand Canyon Village, AZ 86023",
    bestSeason: "March through May, and late September through November",
    lead: "The canyon’s most famous trail follows an old Havasupai route down to a grove of cottonwoods about halfway to the river.",
    body: [
      "Havasupai families farmed this green spot beside a spring until the Park Service forced the last of them out in 1928. It was called Indian Garden for most of a century after that. The present name was adopted in 2022, at the request of the tribe, and signs along the trail now tell the story.",
      "The walk down is beautiful and deceptively simple. The walk up is 3,000 feet of switchbacks with the hottest part of the day on your back. Rangers suggest that you turn around at the resthouse a mile and a half down, or the one at three miles, unless you are fit, well supplied and started at first light. They have good reasons."
    ],
    tips: [
      "In December 2026 water was on at the trailhead and at Havasupai Gardens, and off at both resthouses. Carry everything you need.",
      "Do not try to reach the river and return in one day. Phantom Ranch at the bottom is closed until at least January 31, 2027."
    ],
    nearbyTrailSlugs: [
      "south-kaibab-ooh-aah",
      "rim-trail",
      "north-kaibab-coconino",
      "humphreys-peak"
    ]
  },
  {
    slug: 'rim-trail',
    name: "Grand Canyon Rim Trail",
    region: "Grand Canyon",
    distance: "Up to 13 miles one way",
    elevationGain: "About 200 ft of variation",
    difficulty: "Easy",
    estimatedTime: "From 30 minutes to a full day",
    dogFriendly: true,
    dogNote: "Leashed dogs are welcome on the rim, but not on the shuttle buses or below the rim.",
    fee: "$35 per vehicle, good for seven days",
    trailheadAddress: "Mather Point, Grand Canyon Village, AZ 86023",
    bestSeason: "All year",
    lead: "A mostly level path along the South Rim that you can join almost anywhere and leave by shuttle bus when you have had enough.",
    body: [
      "The trail runs from the South Kaibab trailhead to Hermits Rest, and much of the eastern half is paved. Walk ten minutes in either direction from Mather Point and the crowd thins out remarkably. Between Yavapai Point and the village, polished samples of rock are set beside the path, one for each million years or so, from the youngest layer to the oldest.",
      "West of the village the surface turns to dirt, the railings stop and the people become fewer still. Take the shuttle out to Hermits Rest, buy a cup of coffee, and walk back toward the village for as long as it pleases you."
    ],
    tips: [
      "The paved section between the visitor center and the village is suitable for wheelchairs and strollers, though there are some grades.",
      "From December through February you may drive Hermit Road yourself. For the rest of the year you take the shuttle."
    ],
    nearbyTrailSlugs: [
      "south-kaibab-ooh-aah",
      "bright-angel-indian-garden",
      "north-kaibab-coconino",
      "humphreys-peak"
    ]
  },
  {
    slug: 'north-kaibab-coconino',
    name: "North Kaibab Trail to Coconino Overlook",
    region: "Grand Canyon",
    distance: "1.4 miles round trip",
    elevationGain: "790 ft, on the way back",
    difficulty: "Moderate",
    estimatedTime: "1 to 2 hours",
    dogFriendly: false,
    fee: "$35 per vehicle, good for seven days",
    trailheadAddress: "North Kaibab Trailhead, State Route 67, North Rim, AZ 86052",
    bestSeason: "Mid-May through mid-October",
    lead: "A short descent through forest from the North Rim to a sandstone ledge above Roaring Springs Canyon.",
    body: [
      "The trail drops through maple, aspen and fir from a rim that is a thousand feet higher than the southern one, and noticeably cooler. After about three quarters of a mile it comes out of the trees on a bare shelf of rock, and the canyon opens below. This is Coconino Overlook, and it is the right place for most people to turn around.",
      "The country above was changed by the Dragon Bravo Fire of 2025, which burned a great deal of forest and destroyed Grand Canyon Lodge. Burned slopes shed water quickly, and the side canyon below has flooded since. Expect a different landscape from the one in older photographs. Mules use the trail in summer, and they have the right of way."
    ],
    tips: [
      "The road to the North Rim closes for the winter, usually from the beginning of December until the middle of May.",
      "On the South Rim, the walk to Ooh Aah Point is a similar length and can be done all year."
    ],
    alert: "The whole North Kaibab Trail has been closed since a flash flood on August 29, 2026, and the Park Service has given no reopening date.",
    nearbyTrailSlugs: [
      "south-kaibab-ooh-aah",
      "bright-angel-indian-garden",
      "rim-trail",
      "humphreys-peak"
    ]
  },
];
