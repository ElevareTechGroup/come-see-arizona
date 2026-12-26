export interface Trail {
  slug: string;
  name: string;
  region: 'Phoenix Metro' | 'Sedona' | 'Tucson' | 'Flagstaff' | 'Grand Canyon';
  distance: string;
  elevationGain: string;
  difficulty: 'Easy' | 'Easy to Moderate' | 'Moderate' | 'Moderate to Hard' | 'Hard' | 'Very Hard';
  estimatedTime: string;
  dogFriendly: boolean;
  dogNote?: string;
  fee: string;
  trailheadAddress: string;
  bestSeason: string;
  lead: string;
  body: string[];
  tips: string[];
  /** Shown only while the daily conditions file lists the trail as closed or restricted. */
  alert?: string;
  nearbyTrailSlugs: string[];
}

// Checked in December 2026 against the land managers' own pages. Closures belong in `alert`, not in the text,
// because the daily conditions file decides whether they are shown.
export const TRAILS: Trail[] = [
  {
    slug: 'camelback-echo-canyon',
    name: "Echo Canyon Trail, Camelback Mountain",
    region: "Phoenix Metro",
    distance: "2.5 miles round trip",
    elevationGain: "About 1,300 ft",
    difficulty: "Hard",
    estimatedTime: "2 to 3 hours",
    dogFriendly: false,
    fee: "Free",
    trailheadAddress: "4925 E McDonald Dr, Phoenix, AZ 85018",
    bestSeason: "October through April",
    lead: "Echo Canyon is the shorter and steeper of the two trails up Camelback Mountain, with handrails bolted to the rock where the path gives out.",
    body: [
      "The climb starts almost at the parking lot and hardly pauses. Within the first half mile you are pulling yourself up bare rock with a steel rail in one hand, and above that the route follows a gully of boulders where hands are as useful as feet. The city rates it extremely difficult, a phrase that many people read only after they have started.",
      "The top is at 2,704 feet, and it looks over the whole Valley, from the planes at Sky Harbor to the Superstition Mountains in the east. Going down is slower than most people expect and harder on the knees. Leave enough daylight, since the park closes at sunset."
    ],
    tips: [
      "The lot is small and fills early on winter weekends. A weekday is far easier.",
      "When an extreme heat warning is in effect, the city closes the trail from 8 a.m. to 5 p.m."
    ],
    nearbyTrailSlugs: [
      "piestewa-peak",
      "papago-hole-in-rock",
      "toms-thumb",
      "pinnacle-peak"
    ]
  },
  {
    slug: 'camelback-cholla',
    name: "Cholla Trail, Camelback Mountain",
    region: "Phoenix Metro",
    distance: "About 2.6 miles round trip",
    elevationGain: "About 1,300 ft",
    difficulty: "Hard",
    estimatedTime: "2 to 3 hours",
    dogFriendly: false,
    fee: "Free",
    trailheadAddress: "5150 N Invergordon Rd, Paradise Valley, AZ 85253",
    bestSeason: "October through April",
    lead: "Cholla climbs Camelback from the east. It begins gently and ends with a scramble along an exposed ridge, so the second half is much harder than the first suggests.",
    body: [
      "For most of a mile this is a pleasant desert path that winds up the tail end of the mountain with resort golf courses below. Then it reaches the ridge, narrows, and becomes a series of rock steps with a steep drop to either side. Painted marks show the way, and it pays to follow them exactly.",
      "The summit is the same one that Echo Canyon reaches, at 2,704 feet. If you are not comfortable with heights, stop at the saddle where the ridge begins. The view from there is nearly as good, and you will have had a fine walk."
    ],
    tips: [
      "There is no water and no restroom at this trailhead.",
      "Parking on nearby streets is mostly prohibited. Many people arrange to be dropped off."
    ],
    nearbyTrailSlugs: [
      "piestewa-peak",
      "toms-thumb",
      "pinnacle-peak",
      "south-mountain-mormon"
    ]
  },
  {
    slug: 'piestewa-peak',
    name: "Piestewa Peak Summit Trail",
    region: "Phoenix Metro",
    distance: "2.4 miles round trip",
    elevationGain: "About 1,200 ft",
    difficulty: "Hard",
    estimatedTime: "1.5 to 2.5 hours",
    dogFriendly: false,
    fee: "Free",
    trailheadAddress: "2701 E Piestewa Peak Dr, Phoenix, AZ 85016",
    bestSeason: "October through April",
    lead: "Piestewa Peak is a staircase of stone in the middle of Phoenix, climbed before work by people who treat it as a gymnasium.",
    body: [
      "The path is easy to follow and unrelenting. Rough steps, some cut and some natural, climb without a break to a saddle just below the top, and the last stretch is short, steep and airy. You will be passed by runners. It is no reflection on you.",
      "The mountain was renamed for Lori Piestewa, a Hopi soldier from Tuba City who was killed in Iraq in 2003, the first Native American woman to die in combat while serving in the U.S. military. From the summit at 2,610 feet, Camelback stands to the southeast and downtown looks close enough to touch."
    ],
    tips: [
      "Dogs are not allowed on the summit trail, though they are on several others in the same preserve.",
      "The descent is where people slip. Trekking poles help."
    ],
    nearbyTrailSlugs: [
      "camelback-echo-canyon",
      "double-butte-loop",
      "toms-thumb",
      "pinnacle-peak"
    ]
  },
  {
    slug: 'toms-thumb',
    name: "Tom’s Thumb Trail",
    region: "Phoenix Metro",
    distance: "About 4.2 miles round trip",
    elevationGain: "About 1,100 ft",
    difficulty: "Moderate to Hard",
    estimatedTime: "2.5 to 3.5 hours",
    dogFriendly: true,
    fee: "Free",
    trailheadAddress: "23015 N 128th St, Scottsdale, AZ 85255",
    bestSeason: "October through April",
    lead: "A steep walk through granite boulders in the northern McDowell Mountains, ending below a 140-foot block of rock that can be seen from half of Scottsdale.",
    body: [
      "The climbing comes at the start, in a set of long switchbacks between boulders the size of trucks. Once you reach the ridge the trail relaxes, and the Thumb comes into view ahead of you. Rock climbers use it, so there is often somebody to watch while you eat lunch.",
      "This is the wilder end of the McDowell Sonoran Preserve. The trailhead is several miles from the nearest shop, the desert is greener than it is around the city, and on a clear morning you can see Four Peaks and the Superstitions beyond it."
    ],
    tips: [
      "There is no drinking water at the trailhead.",
      "Rock climbers use the Thumb. Do not stand directly below it when somebody is on the wall."
    ],
    alert: "The City of Scottsdale closed the trailhead on November 18, 2026, after rain loosened boulders above it. No reopening date has been given.",
    nearbyTrailSlugs: [
      "camelback-echo-canyon",
      "piestewa-peak",
      "pinnacle-peak",
      "south-mountain-mormon"
    ]
  },
  {
    slug: 'pinnacle-peak',
    name: "Pinnacle Peak Trail",
    region: "Phoenix Metro",
    distance: "4 miles round trip",
    elevationGain: "1,300 ft in all",
    difficulty: "Moderate",
    estimatedTime: "2 to 2.5 hours",
    dogFriendly: false,
    fee: "Free",
    trailheadAddress: "26802 N 102nd Way, Scottsdale, AZ 85262",
    bestSeason: "October through April",
    lead: "A well-built path that goes over the shoulder of a granite spire and down the far side, so you climb in both directions.",
    body: [
      "Pinnacle Peak has been a landmark for as long as there have been people here to look at it. The trail does not go to the top. It crosses the flank of the mountain among boulders and saguaros, passes a couple of overlooks, and drops to a gate on the western side, two miles from where you began.",
      "That means the walk home starts uphill, which surprises some people. If you want half the effort, turn around at the second overlook. The surface is good throughout, and the city staffs a small visitor center at the entrance with water and restrooms."
    ],
    tips: [
      "Dogs and bicycles are not allowed.",
      "The parking lot is modest and very busy on winter mornings."
    ],
    nearbyTrailSlugs: [
      "toms-thumb",
      "camelback-echo-canyon",
      "piestewa-peak",
      "south-mountain-mormon"
    ]
  },
  {
    slug: 'gateway-loop',
    name: "Gateway Loop",
    region: "Phoenix Metro",
    distance: "4.5 mile loop",
    elevationGain: "About 650 ft",
    difficulty: "Moderate",
    estimatedTime: "2 to 2.5 hours",
    dogFriendly: true,
    fee: "Free",
    trailheadAddress: "18333 N Thompson Peak Pkwy, Scottsdale, AZ 85255",
    bestSeason: "October through April",
    lead: "The Gateway Loop is the best introduction to the McDowell Sonoran Preserve, with a steady climb to a saddle and an easy way down.",
    body: [
      "The trail leaves from the largest and best equipped trailhead in the preserve and crosses open desert toward the mountains. Go around counterclockwise if you like to climb while you are fresh. The high point is a saddle where the ground falls away to the west and you can see across the Valley to the White Tanks.",
      "Everything the Sonoran Desert is known for grows along the way, and small signs near the start tell you what you are looking at. There is a flat, paved nature trail beside the building for anyone who would rather not do the loop."
    ],
    tips: [
      "There are restrooms, shade and drinking water at the trailhead.",
      "Mountain bikers and horses share the trail. Horses always have the right of way."
    ],
    nearbyTrailSlugs: [
      "camelback-echo-canyon",
      "piestewa-peak",
      "pinnacle-peak",
      "south-mountain-mormon"
    ]
  },
  {
    slug: 'south-mountain-mormon',
    name: "Mormon Trail to Fat Man’s Pass",
    region: "Phoenix Metro",
    distance: "About 3.7 miles round trip",
    elevationGain: "About 930 ft",
    difficulty: "Moderate",
    estimatedTime: "2 to 2.5 hours",
    dogFriendly: true,
    fee: "Free",
    trailheadAddress: "8610 S 24th St, Phoenix, AZ 85042",
    bestSeason: "October through April",
    lead: "A climb up the north side of South Mountain to a basin of smooth granite, where the trail squeezes through a gap about a foot wide.",
    body: [
      "The first mile is a rocky climb with the whole city spread out behind you. At the top it joins the National Trail and everything changes. The path levels out, the noise disappears, and you walk into Hidden Valley, a bowl of polished boulders that children treat as a playground.",
      "Fat Man’s Pass is a slot between two enormous rocks, worn smooth by decades of people sliding through sideways. There is a way around for anyone who would prefer it. A little farther on, a natural tunnel makes a good place to turn back."
    ],
    tips: [
      "Wayfinding in Hidden Valley can be confusing. Take a photograph of the map at the junction.",
      "When an extreme heat warning is in effect, the city closes the trail from 8 a.m. to 5 p.m."
    ],
    nearbyTrailSlugs: [
      "papago-hole-in-rock",
      "estrella-competitive",
      "camelback-echo-canyon",
      "piestewa-peak"
    ]
  },
  {
    slug: 'papago-hole-in-rock',
    name: "Hole-in-the-Rock, Papago Park",
    region: "Phoenix Metro",
    distance: "0.3 miles round trip",
    elevationGain: "Less than 100 ft",
    difficulty: "Easy",
    estimatedTime: "20 to 30 minutes",
    dogFriendly: true,
    fee: "Free",
    trailheadAddress: "625 N Galvin Pkwy, Phoenix, AZ 85008",
    bestSeason: "All year, early or late in summer",
    lead: "Ten minutes on rough stone steps bring you to a natural window in a red butte, with downtown Phoenix framed inside it.",
    body: [
      "Wind and water hollowed out this chamber long before anybody built a city to look at from it. The path goes around the back of the butte and climbs to the opening, where you can sit on the smooth floor with your feet toward the view. The Hohokam are believed to have used a shaft of light through the ceiling to follow the seasons.",
      "At sunset it is crowded and good-natured, with more tripods than seats. Come at sunrise and you may be alone. The Desert Botanical Garden and the zoo are both within five minutes."
    ],
    tips: [
      "The rock is worn smooth and can be slippery. Hold on to small children near the edge.",
      "The trailhead is open from 5 a.m. to 7 p.m."
    ],
    nearbyTrailSlugs: [
      "camelback-echo-canyon",
      "south-mountain-mormon",
      "piestewa-peak",
      "toms-thumb"
    ]
  },
  {
    slug: 'double-butte-loop',
    name: "Double Butte Loop, Papago Park",
    region: "Phoenix Metro",
    distance: "2.3 mile loop",
    elevationGain: "Less than 150 ft",
    difficulty: "Easy",
    estimatedTime: "1 hour",
    dogFriendly: true,
    fee: "Free",
    trailheadAddress: "West Park Drive, Papago Park, Phoenix, AZ 85008",
    bestSeason: "October through May",
    lead: "A nearly level circuit around the red buttes on the western side of Papago Park, good for a short walk near the airport.",
    body: [
      "If you have two hours before a flight, this is a better use of them than the terminal. The loop runs around a pair of sandstone buttes on wide desert paths, with Camelback Mountain to the north and planes going over at regular intervals.",
      "The rock is full of holes, and birds nest in many of them. Runners and dog walkers from the neighborhood are here every morning. The ground is easy enough for older children on bicycles."
    ],
    tips: [
      "There are no markers where the loop meets other paths at the start. Keep the buttes on the same side of you the whole way.",
      "There is very little shade."
    ],
    nearbyTrailSlugs: [
      "camelback-echo-canyon",
      "south-mountain-mormon",
      "piestewa-peak",
      "toms-thumb"
    ]
  },
  {
    slug: 'lookout-mountain',
    name: "Lookout Mountain Summit Trail",
    region: "Phoenix Metro",
    distance: "About 1 mile round trip",
    elevationGain: "475 ft",
    difficulty: "Moderate",
    estimatedTime: "45 minutes to 1 hour",
    dogFriendly: true,
    fee: "Free",
    trailheadAddress: "15600 N 16th St, Phoenix, AZ 85022",
    bestSeason: "October through April",
    lead: "A short, steep neighborhood climb in north Phoenix that gives you a summit without the crowds on Camelback.",
    body: [
      "Half a mile of loose, rocky path goes straight at the mountain and reaches the top before you have settled into a rhythm. The last hundred yards need care, and hands. From the summit you look south across the Phoenix Mountains and north to the open country beyond the freeway.",
      "It makes a good first test for anyone wondering whether to try something bigger. A longer and much flatter path goes around the base of the mountain, and that is the better choice with a dog on a warm day."
    ],
    tips: [
      "The surface is loose. Wear shoes with real tread.",
      "North Mountain Park nearby is closed for renovation until early 2028, so this trailhead may be busier than usual."
    ],
    nearbyTrailSlugs: [
      "thunderbird-h3",
      "camelback-echo-canyon",
      "toms-thumb",
      "pinnacle-peak"
    ]
  },
  {
    slug: 'sunrise-peak',
    name: "Sunrise Trail to Sunrise Peak",
    region: "Phoenix Metro",
    distance: "About 4 miles round trip",
    elevationGain: "About 1,200 ft",
    difficulty: "Hard",
    estimatedTime: "2.5 to 3.5 hours",
    dogFriendly: true,
    fee: "Free",
    trailheadAddress: "12101 N 145th Way, Scottsdale, AZ 85259",
    bestSeason: "October through April",
    lead: "A steady climb up the southern end of the McDowell Mountains to a rounded summit with a view in every direction.",
    body: [
      "The trail wastes no time on flat ground. It zigzags up a dry hillside from a small trailhead at the eastern end of Via Linda, and with each turn more of the Valley appears behind you. Near the top a short spur leaves the main trail and climbs the last steep pitch to the summit.",
      "From there you can see Fountain Hills and its fountain on one side, if it happens to be running, and Scottsdale on the other. The peak is just over 3,000 feet. Carry a jacket in winter, because the wind up there is colder than the parking lot suggests."
    ],
    tips: [
      "The whole route faces the sun. Start early even in spring.",
      "Dogs must be on a leash."
    ],
    nearbyTrailSlugs: [
      "pinnacle-peak",
      "usery-wind-cave",
      "camelback-echo-canyon",
      "piestewa-peak"
    ]
  },
  {
    slug: 'lost-dog-wash',
    name: "Lost Dog Wash and Taliesin Overlook",
    region: "Phoenix Metro",
    distance: "About 4 miles round trip",
    elevationGain: "About 400 ft",
    difficulty: "Easy to Moderate",
    estimatedTime: "2 hours",
    dogFriendly: true,
    fee: "Free",
    trailheadAddress: "12601 N 124th St, Scottsdale, AZ 85259",
    bestSeason: "October through April",
    lead: "A gentle walk into the McDowell foothills, ending at an overlook above Frank Lloyd Wright’s Taliesin West.",
    body: [
      "The path rises so gradually that you barely register it. It crosses a couple of sandy washes, goes in among saguaros and palo verdes, and comes out at a low ridge with a bench and a wide view to the west. Taliesin West is below, half hidden, which is how Wright wanted it.",
      "Because the grade is easy, this is one of the more sociable trails in the preserve, with strollers of the walking kind and plenty of dogs. To make a longer morning of it, come back by the Ringtail Trail."
    ],
    tips: [
      "Sunset from the overlook is excellent. Bring a headlamp for the walk down, and note that the preserve closes at dark.",
      "There are restrooms and water at the trailhead."
    ],
    nearbyTrailSlugs: [
      "camelback-echo-canyon",
      "piestewa-peak",
      "pinnacle-peak",
      "south-mountain-mormon"
    ]
  },
  {
    slug: 'usery-wind-cave',
    name: "Wind Cave Trail, Usery Mountain",
    region: "Phoenix Metro",
    distance: "About 3 miles round trip",
    elevationGain: "About 800 ft",
    difficulty: "Moderate",
    estimatedTime: "2 hours",
    dogFriendly: true,
    fee: "$10 per vehicle",
    trailheadAddress: "3939 N Usery Pass Rd, Mesa, AZ 85207",
    bestSeason: "October through April",
    lead: "The most popular walk in Usery Mountain Regional Park climbs Pass Mountain to a shallow alcove below a band of pale rock.",
    body: [
      "A light-colored stripe runs across the face of Pass Mountain, visible from much of Mesa, and the trail goes up to it. The lower half is an easy approach through cholla. The upper half is steeper and rockier, with switchbacks that swing out to views over the East Valley.",
      "The cave is more of an overhang, perhaps ten feet high, but the shade is real and so is the view. Water seeps from the ceiling in places and keeps a few plants alive. Most people have a snack and turn around here."
    ],
    tips: [
      "Bees live in the rock near the cave. Leave food packed away, and go back down if they seem agitated.",
      "A rough, unmaintained route continues to the top. It is only for experienced hikers."
    ],
    nearbyTrailSlugs: [
      "peralta-fremont-saddle",
      "sunrise-peak",
      "camelback-echo-canyon",
      "piestewa-peak"
    ]
  },
  {
    slug: 'peralta-fremont-saddle',
    name: "Peralta Trail to Fremont Saddle",
    region: "Phoenix Metro",
    distance: "About 5 miles round trip",
    elevationGain: "About 1,400 ft",
    difficulty: "Moderate to Hard",
    estimatedTime: "3 to 4 hours",
    dogFriendly: true,
    fee: "Free",
    trailheadAddress: "Peralta Trailhead, Peralta Rd, Gold Canyon, AZ 85118",
    bestSeason: "October through April",
    lead: "A canyon walk in the Superstition Mountains with the view held back until the last step, when Weavers Needle appears all at once.",
    body: [
      "The trail follows a canyon full of odd stone columns, crossing the streambed several times as it climbs. There is some shade from oaks and cliffs in the early part, which is rare in these mountains. Higher up the path crosses bare rock, and then you walk through a gap at Fremont Saddle and there it is.",
      "Weavers Needle is a thousand-foot spire of volcanic rock, and it is tied to the story of the Lost Dutchman’s gold, which people have been searching for since the 1890s. Several have died doing it. The treasure most visitors come home with is a photograph."
    ],
    tips: [
      "The last miles to the trailhead are unpaved. An ordinary car can usually manage in dry weather.",
      "There is no water. Sign the log book at the start."
    ],
    nearbyTrailSlugs: [
      "flatiron-siphon-draw",
      "camelback-echo-canyon",
      "piestewa-peak",
      "toms-thumb"
    ]
  },
  {
    slug: 'flatiron-siphon-draw',
    name: "Siphon Draw Trail to the Flatiron",
    region: "Phoenix Metro",
    distance: "About 6 miles round trip",
    elevationGain: "About 2,800 ft",
    difficulty: "Very Hard",
    estimatedTime: "5 to 7 hours",
    dogFriendly: false,
    dogNote: "Leashed dogs may go as far as the basin, but the scramble above it is no place for one.",
    fee: "$10 for one person in a vehicle, $20 for two to four",
    trailheadAddress: "Lost Dutchman State Park, 6109 N Apache Trl, Apache Junction, AZ 85119",
    bestSeason: "November through March",
    lead: "One of the toughest day hikes near Phoenix goes up a chute in the front of the Superstitions to a flat prow of rock high above the desert.",
    body: [
      "The first two miles are a real trail, leading from the campground into a smooth stone basin that sometimes has a trickle of a waterfall. Many people stop there and have had an excellent day. Beyond it there is no maintained path. White dots lead up a steep gully of boulders and loose rock, and near the top is a wall about ten feet high that has to be climbed.",
      "Then you walk out onto the Flatiron, and the ground simply ends. The campground is a few pale specks nearly 3,000 feet below. Coming down takes about as long as going up and demands more attention."
    ],
    tips: [
      "Rescues are common. Carry at least three liters of water, start at opening time and set an hour at which you will turn back.",
      "Wear gloves if you have them. The rock in the gully is sharp and you will be holding on to it."
    ],
    alert: "A detour around construction near the start of the trail has been reported. Call the park at 480-982-4485 before you set out.",
    nearbyTrailSlugs: [
      "peralta-fremont-saddle",
      "camelback-echo-canyon",
      "piestewa-peak",
      "toms-thumb"
    ]
  },
  {
    slug: 'pass-mountain',
    name: "Pass Mountain Loop",
    region: "Phoenix Metro",
    distance: "About 7.5 mile loop",
    elevationGain: "About 1,000 ft",
    difficulty: "Moderate",
    estimatedTime: "3 to 4 hours",
    dogFriendly: true,
    fee: "$10 per vehicle",
    trailheadAddress: "3939 N Usery Pass Rd, Mesa, AZ 85207",
    bestSeason: "November through March",
    lead: "A long circuit of the mountain behind Usery park, with city on one side and what looks like untouched desert on the other.",
    body: [
      "The two halves of this loop feel like different hikes. The western side is a rolling path through dense cactus within sight of Mesa. Then you round the northern end, enter the Tonto National Forest and lose the city completely. In its place are the Goldfield Mountains, Four Peaks and mile after mile of open country.",
      "Going clockwise puts most of the climbing in the first half and saves the best views for the middle. The trail on the back side is narrow and crosses steep slopes, though it is never difficult."
    ],
    tips: [
      "There is no water after the trailhead.",
      "After a wet winter, March brings good wildflowers on the eastern side."
    ],
    nearbyTrailSlugs: [
      "peralta-fremont-saddle",
      "camelback-echo-canyon",
      "piestewa-peak",
      "toms-thumb"
    ]
  },
  {
    slug: 'white-tank-waterfall',
    name: "Waterfall Trail, White Tank Mountains",
    region: "Phoenix Metro",
    distance: "About 2 miles round trip",
    elevationGain: "About 250 ft",
    difficulty: "Easy",
    estimatedTime: "1 hour",
    dogFriendly: true,
    fee: "$10 per vehicle",
    trailheadAddress: "20304 W White Tank Mountain Rd, Waddell, AZ 85355",
    bestSeason: "November through March",
    lead: "An easy path past ancient rock carvings to a dark, narrow canyon that has a waterfall for a few days each year.",
    body: [
      "The first half mile is smooth and barrier-free, and it leads to the best part. At Petroglyph Plaza a group of dark boulders is covered with figures, spirals and animals cut by people who lived here many centuries ago. Take your time, because more of them appear the longer you look.",
      "After that the path becomes rocky and enters a slot in the mountain where the walls close in and the temperature drops. For most of the year the pool at the end is dry or nearly so. Within a day or two of a good rain, water comes down the cliff, and everyone in the West Valley seems to know it."
    ],
    tips: [
      "Come on the day after heavy rain, never during it.",
      "Do not touch the petroglyphs. Oil from hands damages the surface."
    ],
    nearbyTrailSlugs: [
      "estrella-competitive",
      "victory-steps-verrado",
      "thunderbird-h3",
      "camelback-echo-canyon"
    ]
  },
  {
    slug: 'browns-ranch',
    name: "Brown’s Ranch and Brown’s Mountain",
    region: "Phoenix Metro",
    distance: "About 5.4 miles round trip",
    elevationGain: "About 450 ft",
    difficulty: "Easy to Moderate",
    estimatedTime: "2.5 hours",
    dogFriendly: true,
    fee: "Free",
    trailheadAddress: "30301 N Alma School Pkwy, Scottsdale, AZ 85262",
    bestSeason: "October through April",
    lead: "Broad old ranch roads and an optional small summit, in the flat northern half of the McDowell Sonoran Preserve.",
    body: [
      "Cattle grazed here until the 1970s, and the old roads they left behind make generous, easy trails through very healthy desert. You can walk side by side, which is less common than it sounds. Large saguaros, granite knobs and long views of the mountains keep it from being dull.",
      "Brown’s Mountain, a dark, flat-topped hill, gives the walk a goal. A short path climbs about 300 feet to a saddle near the top. The network is large and every junction is signed and numbered, so it is simple to make the outing longer."
    ],
    tips: [
      "Bicycles are common on weekends.",
      "Shade is scarce once you leave the trailhead. Bring a hat and more water than you expect to need."
    ],
    alert: "The trailhead has been rebuilt, and the city’s own pages disagree about whether it has reopened. Call 480-312-7013 first. The Granite Mountain and Fraesfield trailheads lead into the same network.",
    nearbyTrailSlugs: [
      "camelback-echo-canyon",
      "piestewa-peak",
      "pinnacle-peak",
      "south-mountain-mormon"
    ]
  },
  {
    slug: 'thunderbird-h3',
    name: "H-3 Trail, Thunderbird Conservation Park",
    region: "Phoenix Metro",
    distance: "About 2.2 miles round trip",
    elevationGain: "About 500 ft",
    difficulty: "Moderate",
    estimatedTime: "1 to 1.5 hours",
    dogFriendly: true,
    fee: "Free",
    trailheadAddress: "22800 N 59th Ave, Glendale, AZ 85310",
    bestSeason: "October through April",
    lead: "A hill climb in the northwest Valley with a surprisingly large view for a walk that takes about an hour.",
    body: [
      "Glendale set aside these volcanic hills before the suburbs reached them, and they are now an island of desert with houses on every side. The H-3 Trail goes up and over one of them. The climb is short and stony and the top is broad enough to wander around on.",
      "Arrowhead’s lakes lie to the south, the Hedgpeth Hills run off to the west, and at sunset the rocks turn a deep brown red. Rabbits, quail and the occasional coyote come out at the same hour."
    ],
    tips: [
      "The park is open from sunrise to sunset.",
      "The surface is loose volcanic stone. Wear shoes with tread."
    ],
    alert: "Glendale is rebuilding the parking lots in turn. The 55th Avenue lot is closed through February 2027, and the lot at 67th Avenue is due to close in January. Call 602-532-6250 to ask which one is open.",
    nearbyTrailSlugs: [
      "lookout-mountain",
      "white-tank-waterfall",
      "estrella-competitive",
      "camelback-echo-canyon"
    ]
  },
  {
    slug: 'estrella-competitive',
    name: "Competitive Track, Estrella Mountain",
    region: "Phoenix Metro",
    distance: "About 10 miles for the long loop",
    elevationGain: "About 870 ft",
    difficulty: "Moderate",
    estimatedTime: "4 to 5 hours on foot",
    dogFriendly: true,
    fee: "$10 per vehicle",
    trailheadAddress: "14805 W Vineyard Ave, Goodyear, AZ 85338",
    bestSeason: "November through March",
    lead: "A track laid out for mountain bike and trail running races, open to walkers who do not mind sharing it.",
    body: [
      "Most people in this corner of the park are on two wheels. The long loop swoops through low desert hills on smooth, narrow tread, with constant small ups and downs instead of any one big climb. Runners like it for the same reason that cyclists do.",
      "For hikers it offers distance and solitude, which are hard to find close to Phoenix. The Sierra Estrella stands to the south with no road across it. If ten miles is more than you want, ask at the park entrance about the shorter loops and the regular hiking trails."
    ],
    tips: [
      "Travel in the direction shown on the signs, and listen for riders coming up behind you.",
      "There is no shade at all."
    ],
    nearbyTrailSlugs: [
      "white-tank-waterfall",
      "victory-steps-verrado",
      "south-mountain-mormon",
      "camelback-echo-canyon"
    ]
  },
  {
    slug: 'victory-steps-verrado',
    name: "Victory Steps, Verrado",
    region: "Phoenix Metro",
    distance: "0.4 miles round trip",
    elevationGain: "About 200 ft",
    difficulty: "Moderate",
    estimatedTime: "20 to 30 minutes",
    dogFriendly: false,
    dogNote: "Guides disagree about dogs on the steps. Follow the sign at the bottom, and in any case the stairs are steep and crowded.",
    fee: "Free",
    trailheadAddress: "N Verrado Way, Buckeye, AZ 85396",
    bestSeason: "October through May",
    lead: "More than 300 railroad-tie steps go straight up a hill in the Verrado neighborhood of Buckeye.",
    body: [
      "This is exercise with a view. The steps rise in a single line up the front of a hill at the foot of the White Tank Mountains, and by the halfway point conversation has usually stopped. At the top the whole West Valley is laid out below you.",
      "Regulars go up and down several times. One trip is enough for most visitors, and it combines well with breakfast on Verrado’s Main Street, five minutes away."
    ],
    tips: [
      "Several trails into the White Tanks start nearby if you want a longer walk.",
      "There is no shade on the steps."
    ],
    alert: "The steps belong to the Verrado community, and we could not find an official notice about public access. Read the signs when you arrive.",
    nearbyTrailSlugs: [
      "estrella-competitive",
      "white-tank-waterfall",
      "south-mountain-mormon",
      "camelback-echo-canyon"
    ]
  },
  {
    slug: 'cathedral-rock',
    name: "Cathedral Rock Trail",
    region: "Sedona",
    distance: "1.1 miles round trip",
    elevationGain: "669 ft",
    difficulty: "Moderate to Hard",
    estimatedTime: "1.5 to 2 hours",
    dogFriendly: true,
    dogNote: "Leashed dogs are allowed, though most cannot manage the steep crack without being lifted.",
    fee: "$5 Red Rock Pass, or a national parks pass",
    trailheadAddress: "Cathedral Rock Trailhead, Back O Beyond Rd, Sedona, AZ 86336",
    bestSeason: "March through May, and October through November",
    lead: "Half a mile of steep sandstone leads to a saddle between the spires of the most photographed rock in Arizona.",
    body: [
      "Wire baskets filled with stones mark the way up ledges and slabs of red rock. About a third of the way along you come to a crack, perhaps 40 feet of it, where you will use both hands and choose your footholds carefully. People who dislike heights often stop just below it, on a wide shelf with a splendid view of its own.",
      "The trail ends in a gap between two towers, with a long drop on the western side. It is a fine place to sit for a while. In the last hour of the day the stone glows, but remember that you have the crack to climb down in whatever light is left."
    ],
    tips: [
      "On days when the free Sedona Shuttle runs, the parking lot here is closed.",
      "Avoid the trail when the rock is wet or icy."
    ],
    alert: "Flood closures are in effect in parts of the Red Rock Ranger District. We found no order that names this trail, but washes may be damaged or running. Call 928-203-2900.",
    nearbyTrailSlugs: [
      "bell-rock-courthouse",
      "airport-mesa",
      "boynton-canyon",
      "devils-bridge"
    ]
  },
  {
    slug: 'devils-bridge',
    name: "Devil’s Bridge Trail",
    region: "Sedona",
    distance: "About 4 miles round trip from Mescal or Dry Creek Vista",
    elevationGain: "About 400 ft",
    difficulty: "Moderate",
    estimatedTime: "2 to 3 hours",
    dogFriendly: true,
    fee: "$5 Red Rock Pass, or a national parks pass",
    trailheadAddress: "Mescal Trailhead, Long Canyon Rd, Sedona, AZ 86336",
    bestSeason: "March through May, and September through November",
    lead: "A natural sandstone arch about 50 feet high that you can walk out onto, if your nerves and the line of people allow.",
    body: [
      "Most of the walk is easy, across red ground dotted with juniper. The effort is saved for the end, where stone steps climb steeply to the level of the arch. From the front it looks like a narrow ribbon in the sky. When you are on it, you find it is about five feet wide at the narrowest point.",
      "People queue here to have their picture taken, and on a spring weekend the wait can be an hour. Be on the trail at sunrise and you may have it to yourself for ten minutes, which is as much as anybody gets."
    ],
    tips: [
      "The closer trailhead is on Dry Creek Road, which needs a high-clearance vehicle. Everyone else walks from Mescal or Dry Creek Vista.",
      "There are no railings on the arch. Keep hold of children, and give other people room."
    ],
    alert: "Flood closures are in effect in parts of the Red Rock Ranger District. We found no order that names this trail, but washes may be damaged or running. Call 928-203-2900.",
    nearbyTrailSlugs: [
      "boynton-canyon",
      "fay-canyon",
      "cathedral-rock",
      "bell-rock-courthouse"
    ]
  },
  {
    slug: 'bell-rock-courthouse',
    name: "Bell Rock and Courthouse Butte Loop",
    region: "Sedona",
    distance: "About 4 mile loop",
    elevationGain: "About 300 ft",
    difficulty: "Easy",
    estimatedTime: "2 to 2.5 hours",
    dogFriendly: true,
    fee: "$5 Red Rock Pass, or a national parks pass",
    trailheadAddress: "Bell Rock Vista parking, State Route 179, Sedona, AZ 86351",
    bestSeason: "All year, early in summer",
    lead: "The best easy walk in Sedona circles two great red buttes and leaves most of the crowd behind after the first half mile.",
    body: [
      "Nearly everyone who stops here climbs a little way up the side of Bell Rock, takes a photograph and goes back to the car. Keep walking. On the far side of Courthouse Butte the highway noise fades and the path runs through quiet desert, with cliffs overhead and Munds Mountain to the east.",
      "The ground is mostly level, with a few stretches of open rock where you follow stone cairns. It is a good choice for a family or for a first morning at this altitude. Go around clockwise to have the sun behind you early in the day."
    ],
    tips: [
      "The southern lot, Bell Rock Vista, is larger than the northern one and fills later.",
      "There is almost no shade. Carry more water than the distance suggests."
    ],
    alert: "Flood closures are in effect in parts of the Red Rock Ranger District. We found no order that names this trail, but washes may be damaged or running. Call 928-203-2900.",
    nearbyTrailSlugs: [
      "cathedral-rock",
      "mescal-courthouse",
      "airport-mesa",
      "devils-bridge"
    ]
  },
  {
    slug: 'boynton-canyon',
    name: "Boynton Canyon Trail",
    region: "Sedona",
    distance: "6 miles round trip",
    elevationGain: "931 ft",
    difficulty: "Moderate",
    estimatedTime: "3 to 4 hours",
    dogFriendly: true,
    fee: "$5 Red Rock Pass, or a national parks pass",
    trailheadAddress: "Boynton Canyon Trailhead, Boynton Canyon Rd, Sedona, AZ 86336",
    bestSeason: "March through May, and October through November",
    lead: "A long walk up a box canyon that begins in red rock and desert scrub and ends in shade among tall pines.",
    body: [
      "The first mile runs along the fence above Enchantment Resort, and you may wonder what the fuss is about. Be patient. After that the canyon narrows, the trees grow taller, and the path crosses a small stream bed under oaks and maples that turn red in the fall.",
      "It ends at a rock amphitheater with walls hundreds of feet high. The Yavapai-Apache people regard this canyon as the place where they came into the world, so treat it as you would a church. There are old dwellings in the cliffs. Look at them from a distance and leave them alone."
    ],
    tips: [
      "A spur near the start climbs to two rock spires known as a vortex site. It adds about 30 minutes.",
      "The canyon floods after heavy rain. Do not go in if storms are forecast."
    ],
    alert: "Flood closures are in effect in parts of the Red Rock Ranger District. We found no order that names this trail, but washes may be damaged or running. Call 928-203-2900.",
    nearbyTrailSlugs: [
      "devils-bridge",
      "fay-canyon",
      "cathedral-rock",
      "bell-rock-courthouse"
    ]
  },
  {
    slug: 'west-fork-oak-creek',
    name: "West Fork of Oak Creek",
    region: "Sedona",
    distance: "About 6.5 miles round trip",
    elevationGain: "About 250 ft",
    difficulty: "Easy to Moderate",
    estimatedTime: "3 to 4 hours",
    dogFriendly: true,
    fee: "About $11 per vehicle at Call of the Canyon",
    trailheadAddress: "Call of the Canyon, State Route 89A, Sedona, AZ 86336",
    bestSeason: "May through October",
    lead: "Red and white cliffs, a clear stream and maples that turn scarlet in October have made this the best loved walk near Sedona.",
    body: [
      "The path begins in an old orchard, passes the ruins of a lodge where Zane Grey and Clark Gable once stayed, and enters a canyon whose walls rise hundreds of feet on both sides. It crosses the stream about a dozen times on stepping stones. Nothing about it is steep, and there is shade almost everywhere, which is unusual in this country.",
      "The maintained trail stops after a little more than three miles, at a place where the water fills the canyon from side to side. Mid-October is the famous season, when the maples turn red against the pale stone. It is also the most crowded, with cars waiting at the gate before it opens."
    ],
    tips: [
      "Highway 89A is closed north of Pine Flat Campground through much of 2027, so the only approach is from Sedona.",
      "For fall color without the canyon, try the Kachina Trail near Flagstaff."
    ],
    alert: "The Forest Service has closed the canyon through February 28, 2027, because of falling rock and flood debris from a burned area above it. The order has been extended before.",
    nearbyTrailSlugs: [
      "cathedral-rock",
      "boynton-canyon",
      "soldier-pass",
      "devils-bridge"
    ]
  },
  {
    slug: 'soldier-pass',
    name: "Soldier Pass Trail and Seven Sacred Pools",
    region: "Sedona",
    distance: "4 miles round trip",
    elevationGain: "641 ft",
    difficulty: "Moderate",
    estimatedTime: "2 to 3 hours",
    dogFriendly: true,
    fee: "Free",
    trailheadAddress: "Soldier Pass Trailhead, Forest Service Rd 9904, Sedona, AZ 86336",
    bestSeason: "March through May, and October through November",
    lead: "A sinkhole, a staircase of small rock pools and a hidden arch, all within two miles of a Sedona neighborhood.",
    body: [
      "The first surprise comes after about ten minutes. Devil’s Kitchen is a sinkhole with a slab the size of a house lying at the bottom, where it dropped when the ground gave way. A quarter mile farther on, the Seven Sacred Pools step down a shelf of red sandstone and hold water when everything around them is dry.",
      "Most people turn back there. The trail goes on up to a wooded pass, and a side path on the right leads to a set of arches in the cliff that you can climb inside. The last part is steep and well worth it."
    ],
    tips: [
      "The lot has room for about 14 cars and is open from 8 a.m. to 6 p.m. It closes when the free shuttle is running, so plan on the shuttle.",
      "Do not swim or wade in the pools. Animals depend on them."
    ],
    alert: "Flood closures are in effect in parts of the Red Rock Ranger District. We found no order that names this trail, but washes may be damaged or running. Call 928-203-2900.",
    nearbyTrailSlugs: [
      "devils-bridge",
      "airport-mesa",
      "cathedral-rock",
      "bell-rock-courthouse"
    ]
  },
  {
    slug: 'bear-mountain',
    name: "Bear Mountain Trail",
    region: "Sedona",
    distance: "About 5 miles round trip",
    elevationGain: "About 2,000 ft",
    difficulty: "Very Hard",
    estimatedTime: "4 to 6 hours",
    dogFriendly: true,
    dogNote: "Leashed dogs are allowed, but the ledges are hard on them.",
    fee: "$5 Red Rock Pass, or a national parks pass",
    trailheadAddress: "Doe Mountain Trailhead, Boynton Pass Rd, Sedona, AZ 86336",
    bestSeason: "October through April",
    lead: "The hardest of Sedona’s well-known trails climbs in giant steps, and every one of them looks like the top until you get there.",
    body: [
      "From the road the mountain appears to be a single slope. It turns out to be a series of terraces, each separated from the next by a band of cliff that the trail finds a way through. You cross flat ground, climb, cross and climb again, on red rock at the bottom and cream-colored stone higher up.",
      "The marked route ends at a rim with a view across canyons to the San Francisco Peaks. You will have the last part more or less to yourself, since a good many people stop at the second terrace. There is no shade and no water anywhere on it."
    ],
    tips: [
      "Avoid it in summer, and in wind, snow or lightning at any time of year.",
      "For the same view with a quarter of the climbing, take the Doe Mountain Trail across the road."
    ],
    alert: "Flood closures are in effect in parts of the Red Rock Ranger District. We found no order that names this trail, but washes may be damaged or running. Call 928-203-2900.",
    nearbyTrailSlugs: [
      "boynton-canyon",
      "devils-bridge",
      "cathedral-rock",
      "bell-rock-courthouse"
    ]
  },
  {
    slug: 'fay-canyon',
    name: "Fay Canyon Trail",
    region: "Sedona",
    distance: "2.1 miles round trip",
    elevationGain: "144 ft",
    difficulty: "Easy",
    estimatedTime: "1 to 1.5 hours",
    dogFriendly: true,
    fee: "$5 Red Rock Pass, or a national parks pass",
    trailheadAddress: "Fay Canyon Trailhead, Boynton Pass Rd, Sedona, AZ 86336",
    bestSeason: "All year",
    lead: "A short, shady, almost level walk into a red rock canyon, and a good answer when someone in the party does not want to climb.",
    body: [
      "The trail wanders along a sandy wash between walls of red and buff sandstone, under oaks that give real shade for much of the way. It ends at a pile of fallen rock where the canyon divides. Climb up on it, sit down, and listen for canyon wrens.",
      "About half a mile in, an unsigned path on the right scrambles up to a natural arch that stands so close to the cliff behind it that many people walk past without seeing it. That side trip is steep and loose, and the rest of the walk is lovely without it."
    ],
    tips: [
      "It pairs well with Boynton Canyon or Doe Mountain, both a few minutes away.",
      "Stay out of the wash if there is rain in the area."
    ],
    alert: "Flood closures are in effect in parts of the Red Rock Ranger District. We found no order that names this trail, but washes may be damaged or running. Call 928-203-2900.",
    nearbyTrailSlugs: [
      "boynton-canyon",
      "devils-bridge",
      "cathedral-rock",
      "bell-rock-courthouse"
    ]
  },
  {
    slug: 'airport-mesa',
    name: "Airport Mesa Loop",
    region: "Sedona",
    distance: "3.5 mile loop",
    elevationGain: "535 ft",
    difficulty: "Moderate",
    estimatedTime: "2 to 2.5 hours",
    dogFriendly: true,
    fee: "$3 to park at the top, or free at the small saddle lot",
    trailheadAddress: "Airport Rd, Sedona, AZ 86336",
    bestSeason: "October through May",
    lead: "A narrow path around the edge of the mesa in the middle of Sedona, with every famous formation in view at some point.",
    body: [
      "Think of it as a tour of the horizon. As you circle the mesa, Cathedral Rock, Bell Rock, Thunder Mountain and Coffee Pot Rock take turns in front of you. The trail is rougher than people expect, with loose stone and a steep slope on the outside edge, so watch your feet and stop when you want to look.",
      "The small knoll at the saddle is one of the places said to be a vortex. It is also the most popular spot in town for sunset, and the crowd usually applauds. If you would like some quiet, walk the loop in the early morning instead."
    ],
    tips: [
      "The saddle lot holds only a handful of cars. Park at the top of the mesa and walk down.",
      "The south side is fully exposed and hot from May to September."
    ],
    alert: "Flood closures are in effect in parts of the Red Rock Ranger District. We found no order that names this trail, but washes may be damaged or running. Call 928-203-2900.",
    nearbyTrailSlugs: [
      "cathedral-rock",
      "bell-rock-courthouse",
      "soldier-pass",
      "devils-bridge"
    ]
  },
  {
    slug: 'mescal-courthouse',
    name: "Mescal Trail",
    region: "Sedona",
    distance: "About 5 miles round trip",
    elevationGain: "200 ft",
    difficulty: "Easy to Moderate",
    estimatedTime: "2 to 3 hours",
    dogFriendly: true,
    fee: "$5 Red Rock Pass, or a national parks pass",
    trailheadAddress: "Mescal Trailhead, Long Canyon Rd, Sedona, AZ 86336",
    bestSeason: "All year, early in summer",
    lead: "A level path along the foot of Mescal Mountain, partly on open shelves of red rock, with very little climbing for the views you get.",
    body: [
      "This trail is popular with mountain bikers, and you can see why. It follows the contour of the mountain on smooth ground, then moves out onto a sloping bench of bare sandstone above the trees, with cliffs on one side and all of west Sedona on the other.",
      "Walkers can go as far as they like and turn around. The first mile and a half has the best of the open rock. If you want a circuit, the Long Canyon and Deadman’s Pass trails connect with it to make a loop of several miles."
    ],
    tips: [
      "Bikes are supposed to yield to walkers. Keep your ears open anyway.",
      "The free Sedona Shuttle serves this trailhead on the days it runs."
    ],
    alert: "Flood damage closed the crossing of Dry Creek near the trailhead, and we could not confirm that it has reopened. Call the Red Rock Ranger District at 928-203-2900.",
    nearbyTrailSlugs: [
      "bell-rock-courthouse",
      "cathedral-rock",
      "airport-mesa",
      "devils-bridge"
    ]
  },
];
