import type { PhotoKey } from './photos';
import type { GuideFeature } from './guideStories';

export interface CityGuide {
  /** one line under the city's name */
  tagline: string;
  /** opening paragraph: what the place is and why to go */
  lead: string;
  /** how the town came about and how it is laid out today */
  about: string[];
  /** the outing that leads the page; name matches an entry in cityThings.ts */
  feature: GuideFeature & { name: string };
  /** other outings shown with a picture */
  cards: Record<string, PhotoKey>;
}

/**
 * Hand-written openings for the 42 city pages. Facts checked in December 2026.
 * Describe the place, never who should live there.
 */
export const CITY_GUIDES: Record<string, CityGuide> = {
  "phoenix": {
    tagline: "The desert’s capital, with a mountain park on its doorstep",
    lead: "Phoenix is Arizona’s capital and its largest city, spread so widely that it helps to think of it as fifteen places instead of one. Mountains rise out of the middle of it, and a trailhead is rarely far from wherever you happen to be staying.",
    about: [
      "The Hohokam farmed this valley for centuries, watering it with a network of canals, and some of the canals dug later followed the same paths. The modern city began in 1867 as a farming settlement near the Salt River, and it has been growing outward ever since.",
      "The city divides itself into 15 urban villages, from Ahwatukee, tucked behind South Mountain, to North Gateway at the far northern edge. They differ a good deal in age, density and distance from downtown, so an address tells you much more than the word Phoenix does."
    ],
    feature: {
      name: "Dobbins Lookout",
      photo: 'southmountain',
      body: [
        "South Mountain Park covers more than 16,000 acres along the southern edge of the city, and a paved road winds five miles up through it to this overlook at 2,330 feet. The stone shelter at the top was built by the Civilian Conservation Corps in the 1930s, and the whole Valley is spread out beneath it.",
        "It is the simplest way to understand how Phoenix fits together. Downtown, the airport and Camelback Mountain line up in front of you, with the ranges to the north behind them. Arrive about forty minutes before sunset and stay until the streetlights have drawn the grid."
      ]
    },
    cards: {
      "Musical Instrument Museum": "mim",
      "Desert Botanical Garden": "desertgarden",
      "Heard Museum": "heard",
      "Hole-in-the-Rock": "papago",
      "Camelback Mountain": "camelback"
    }
  },
  "scottsdale": {
    tagline: "One city, 31 miles long, that changes as you drive north",
    lead: "Scottsdale runs 31 miles from north to south, beginning with walkable blocks of galleries and restaurants and ending in open desert. Most visitors see only the middle. It is worth driving the whole length at least once before you decide what you think of it.",
    about: [
      "The city is named for Winfield Scott, an Army chaplain who came to the valley in the 1880s, and it incorporated in 1951. Phoenix lies along its western side, the McDowell Mountains along its eastern, and Tonto National Forest closes off the north.",
      "About 30,500 acres of that desert are protected inside the city limits as the McDowell Sonoran Preserve. TPC Scottsdale, which opened in 1986 with two courses, brings the professional golf tour to town every winter and fills most of the hotel rooms when it does."
    ],
    feature: {
      name: "Taliesin West",
      photo: 'taliesin',
      body: [
        "Frank Lloyd Wright came to this slope of the McDowell Mountains in 1937 to escape the Wisconsin winter, and for the rest of his life he and his apprentices kept building and rebuilding it. The walls are desert boulders set in concrete, and the low rooms were arranged around the light as it moves through the day.",
        "You can go inside only on a tour, so book ahead, particularly in the cooler months. The rooms include the drafting studio, where many of Wright’s late buildings were drawn. The road up also makes a fine introduction to the northern half of the city."
      ]
    },
    cards: {
      "McDowell Sonoran Preserve": "mcdowell"
    }
  },
  "mesa": {
    tagline: "Baseball in March, the Salt River in July and mountains to the east",
    lead: "Mesa is the third largest city in Arizona, and it reaches 18 miles across the East Valley, from the edge of Tempe to the desert below the Superstition Mountains. Downtown holds its theaters and museums, and the river and the trails begin where the eastern streets run out.",
    about: [
      "The Hohokam dug one of their great canal systems here, with channels as long as 16 miles, and the settlers who arrived centuries later were farming the same ground. Traces of those canals still turn up in the city’s older neighborhoods and museums.",
      "Downtown changed when the Mesa Arts Center opened in 2005, giving the East Valley a serious place for concerts and theater. Light rail now runs through the middle of it on the way to Tempe and Phoenix, which makes an evening out possible without a car."
    ],
    feature: {
      name: "The Cubs at Sloan Park",
      photo: 'sloan',
      body: [
        "For about a month each spring the Chicago Cubs play in west Mesa, and a large part of Chicago seems to come with them. The park holds roughly 15,000 people, many of them on the grass berm beyond the outfield, where a blanket and a hat are all you need.",
        "Weekend games against popular opponents sell out first. A weekday afternoon is easier to get into and just as pleasant, and if you come in the morning you can stand at the fence of the practice fields next door and watch the players work a few yards away."
      ]
    },
    cards: {
      "Salt River Tubing": "saltriver"
    }
  },
  "chandler": {
    tagline: "A 1912 town plaza at the center of a technology city",
    lead: "Chandler has kept something many fast-growing suburbs never had, a proper town center. The plaza that Dr. A.J. Chandler laid out in 1912 still has his hotel on one side and restaurants on the others, about 22 miles southeast of downtown Phoenix.",
    about: [
      "Alexander J. Chandler was a veterinary surgeon who bought ranch land south of Mesa and began selling lots here in 1912. Within a year the new town had the Hotel San Marcos, and the winter guests who came to stay in it put the place on the map.",
      "Farming carried the town for decades after that. Today Intel, Northrop Grumman, Wells Fargo and PayPal all have operations in the city, and the fields that once separated Chandler from Gilbert and Mesa have largely been built over."
    ],
    feature: {
      name: "The Tumbleweed Tree",
      body: [
        "Every December since 1957 Chandler has built its Christmas tree out of tumbleweeds. City crews gather more than a thousand of them from the surrounding desert and vacant lots, fix them to a tall wire frame, and cover the whole prickly structure with paint, glitter and lights until it stands about 33 feet high.",
        "It ought to look like a joke, and after dark it is surprisingly beautiful. The lighting and the parade fall in early December, and the tree stays up through the holidays in the park at the center of downtown, with the old hotel and a row of restaurants close by."
      ]
    },
    cards: {}
  },
  "gilbert": {
    tagline: "Farm country that grew up, and kept some of the farm",
    lead: "Gilbert was once known as the Hay Shipping Capital of the World. It is now the most populous incorporated town in the country, having never bothered to call itself a city, and its water tower still stands over a few blocks of restaurants in the Heritage District.",
    about: [
      "The town began at a railroad stop. In 1902 William “Bobby” Gilbert gave land for the line between Phoenix and Florence, farmers started shipping alfalfa from the siding, and the settlement around it incorporated in 1920.",
      "Mesa lies to the north, Chandler to the southwest and Queen Creek to the southeast, and the borders are mostly a matter of which side of the street you are on. The Heritage District, along Gilbert Road, is the part that people mean when they say downtown."
    ],
    feature: {
      name: "Joe’s Farm Grill",
      photo: 'agritopia',
      body: [
        "Jim and Virginia Johnston bought this land in 1960 to farm it and raise their boys. When the suburbs arrived, their son Joe decided to build a neighborhood around the farm instead of on top of it, and the family’s ranch house became a burger restaurant with a working community garden down the lane.",
        "Order at the window, take your tray out under the trees and then walk through the rows, which residents of Agritopia rent and tend themselves. It gives you a good idea of what Gilbert used to be."
      ]
    },
    cards: {}
  },
  "tempe": {
    tagline: "A university, a lake in a riverbed and a hill covered in petroglyphs",
    lead: "Tempe sits between Phoenix and the rest of the East Valley, and the main campus of Arizona State University sets its pace. The streets around it are denser and livelier than most of the Valley, with a lake, a light rail line and a small mountain all within a walk of one another.",
    about: [
      "The town grew beside a crossing of the Salt River, and the old Hayden Flour Mill still stands at the foot of Mill Avenue under the butte. Behind it, the hill with the gold letter A belongs partly to the campus and partly to the city.",
      "For most of the twentieth century the river here was a dry bed of gravel. In 1999 Tempe dammed a stretch of it and let in the water, and the two-mile lake that resulted has since drawn offices, apartments and a good deal of the city’s social life to its banks."
    ],
    feature: {
      name: "Kayak Tempe Town Lake",
      photo: 'tempelake',
      body: [
        "The lake is about two miles long and fills what used to be the empty bed of the Salt River. You can rent a kayak or a paddleboard at Tempe Beach Park and go east under the old Mill Avenue Bridge and the light rail bridge beyond it, with the towers of downtown on one side of you.",
        "Early morning is the time for it, when the rowing crews are out and the water is still. If you would sooner stay dry, a paved path runs along both banks, and a pedestrian bridge at the western end takes you from one side to the other."
      ]
    },
    cards: {}
  },
  "glendale": {
    tagline: "Antique shops, a century-old ranch and a stadium with a moving field",
    lead: "Glendale keeps its past and its future several miles apart. The old downtown has brick sidewalks, a candy factory and a ranch planted in the 1880s, while out by Loop 101 the stadium, the arena and the restaurants of Westgate fill up on game nights.",
    about: [
      "William John Murphy, who built the Arizona Canal, sold the land and the water rights that started this town in the late 1800s. Water made it farm country, and Sahuaro Ranch, founded in 1886, survives in the middle of the modern city with its orchards and buildings in place.",
      "State Farm Stadium opened in 2006 for the Arizona Cardinals and also hosts the Fiesta Bowl. The arena and the Westgate district grew up beside it, which gave the western edge of the city a center of its own."
    ],
    feature: {
      name: "Westgate and State Farm Stadium",
      photo: 'stadium',
      body: [
        "The grass at this stadium goes outside for the sun. The entire field sits in one tray, 234 feet wide and 403 feet long, and rolls out through the end of the building on 546 steel wheels at the push of a button. The trip takes about 70 minutes. It comes back in when the Cardinals have a game.",
        "Westgate, across the parking lots, has the restaurants and bars, and fills early whenever there is an event at the stadium or the arena beside it. On an ordinary evening it is much calmer, and parking is easy. Check both calendars before you come, whichever of those you would prefer."
      ]
    },
    cards: {}
  },
  "peoria": {
    tagline: "Spring baseball at one end, a desert lake at the other",
    lead: "Peoria is a long city. Its southern end has the old town and a spring training ballpark, and its northern end climbs into the foothills and reaches Lake Pleasant, one of the largest stretches of open water anywhere near Phoenix.",
    about: [
      "The first settlers came from Peoria, Illinois, in 1886, and brought the name with them. They farmed the southern part of what is now the city, close to the Arizona Canal, and the original town site still sits around Grand Avenue.",
      "Growth has moved north ever since, following Lake Pleasant Parkway into rockier and higher ground. The city now extends far enough that a small piece of it lies in Yavapai County, so two addresses in Peoria can be a half-hour drive apart."
    ],
    feature: {
      name: "Lake Pleasant",
      body: [
        "The Bureau of Reclamation built New Waddell Dam across the Agua Fria River in the early 1990s to store water from the Central Arizona Project, and the reservoir behind it has more than 100 miles of shoreline. Saguaros grow right down to the waterline, which is a strange and lovely thing to see from a boat.",
        "You can rent a pontoon boat or a kayak, camp above the shore or learn to scuba dive. Summer weekends are crowded and loud. Come on a weekday in spring or fall, when wild burros sometimes wander down to drink and you may have a cove to yourself."
      ]
    },
    cards: {}
  },
  "surprise": {
    tagline: "White Tank petroglyphs, spring baseball and a name with a story",
    lead: "Surprise lies on the far northwest side of the Valley, between Sun City West and the White Tank Mountains. It had about 30,000 residents in 2000 and more than 143,000 in 2020, so nearly everything you see here is new.",
    about: [
      "Flora Mae Statler founded the town in 1938, and the story goes that she would be surprised if it ever amounted to much. For its first half century she had a point. It was a small farming community on the road to Wickenburg, with one square mile to its name.",
      "Surprise Stadium opened in 2002 and gave the city a center, with a recreation campus and a fishing lake around it. The Kansas City Royals and the Texas Rangers train there each spring, and the White Tank Mountains close off the view to the southwest."
    ],
    feature: {
      name: "Waterfall Trail, White Tank Mountains",
      body: [
        "This is an easy walk of about two miles, there and back, into a canyon on the eastern face of the White Tanks. The first half mile is paved. It passes Petroglyph Plaza, where the Hohokam pecked spirals, animals and human figures into the dark surface of the boulders beside the path.",
        "At the end, the canyon narrows to a high rock alcove with a pool beneath it. On most days there is no waterfall at all. After a good rain, though, water pours over the lip and half the West Valley turns out to see it, so go the next morning and go early."
      ]
    },
    cards: {}
  },
  "goodyear": {
    tagline: "A cotton town with a mountain park and two Ohio ball clubs",
    lead: "Goodyear stretches south from Interstate 10 across the Gila River and into the foothills of the Sierra Estrella, about 17 miles west of downtown Phoenix. The mountains fill the southern horizon, and most of the city’s outdoor life happens in their direction.",
    about: [
      "The name comes from the tire company, which bought 16,000 acres here in 1917 to grow the long-staple cotton it needed for tire cords. A company settlement followed, and it became a town in 1946.",
      "The cotton has mostly gone. Goodyear Ballpark, which the city owns, opened in 2009 for the Cleveland Guardians and the Cincinnati Reds, and new neighborhoods now reach around the end of the mountains at Estrella, where houses surround a pair of lakes."
    ],
    feature: {
      name: "Estrella Mountain Regional Park",
      photo: 'estrella',
      body: [
        "In 1954 this became the first regional park in Maricopa County, and it remains one of the emptier ones. Nearly 20,000 acres of rough desert rise from the Gila River, with more than 30 miles of trail for hikers, cyclists and people on horseback.",
        "The mountains are drier and less visited than those on the Scottsdale side, and on a winter weekday you can walk for an hour without meeting anyone. There is also a developed picnic area near the entrance for a slower afternoon. Bring all the water you will need."
      ]
    },
    cards: {}
  },
  "avondale": {
    tagline: "Stock cars, wetlands and the meeting of three rivers",
    lead: "Avondale sits just west of Phoenix where the Salt, the Gila and the Agua Fria come together. Twice a year NASCAR fills the hillside above its raceway, and for the rest of the year the loudest residents of the south end are the birds.",
    about: [
      "The town began as Coldwater, a stage stop that Billy Moore set up near the Agua Fria in the 1880s. It incorporated under its present name in 1946 and remained farm country, planted mostly in alfalfa and cotton, until the suburbs reached it after 1980.",
      "Goodyear is the next city to the west, with Litchfield Park to the north and Phoenix to the east. Interstate 10 runs through the middle, and the older neighborhoods lie to the south of it, along Western Avenue."
    ],
    feature: {
      name: "Phoenix Raceway",
      body: [
        "Racing began here in 1964 on a one-mile track with a kink in the back straight that no other oval quite shares. Drivers use it to fan out and cut the corner on a restart, and the view of it is best from the rocky hillside beyond the far turns, where fans have been setting up chairs for decades.",
        "NASCAR comes in March and again in October. A hillside ticket is the cheap and sociable way to do it, while a pass to the infield lets you watch the crews through the glass walls of the garages. Whichever you choose, bring ear protection and expect a slow drive out."
      ]
    },
    cards: {}
  },
  "buckeye": {
    tagline: "The western edge of the Valley, with a mountain preserve above it",
    lead: "Buckeye is where metropolitan Phoenix runs out, about 30 miles west of downtown. By area it is the second largest city in Arizona, and a good deal of that is still desert, cotton and mountains, with new neighborhoods arriving in between.",
    about: [
      "Malie Jackson came from Ohio, the Buckeye State, and named the canal he started digging here in 1884 accordingly. The town that grew up along it was founded in 1888, and Monroe Avenue, its old main street, still has the scale of a farm town.",
      "Interstate 10 crosses the city well to the north of that, and most of the newer building has followed the freeway. Verrado, a planned community with a main street of its own, climbs the lower slopes of the White Tank Mountains."
    ],
    feature: {
      name: "Skyline Regional Park",
      body: [
        "The city protects 8,700 acres at the southern end of the White Tank Mountains, two miles north of the freeway, and charges nothing to get in. Trails cross a wash from the main parking area and then divide, some keeping to the valley floor and others climbing directly to the ridges.",
        "It is a good place to watch the sun go down over the open desert toward California, with the suburbs out of sight behind you. A few campsites at the foot of the mountains can be reserved, and the night sky is far darker here than anywhere closer to Phoenix."
      ]
    },
    cards: {}
  },
  "queen-creek": {
    tagline: "Olives, peaches and the foot of the San Tan Mountains",
    lead: "Queen Creek, in the far southeastern corner of the Valley, has held on to more of its farming than most of its neighbors. You can pick peaches here in spring, watch olives being pressed in the fall and hike in the San Tan Mountains in between.",
    about: [
      "The place began as Rittenhouse, a railroad siding where farmers loaded their produce, and it did not incorporate until 1989. The creek it is now named for comes out of the mountains to the east and is usually dry.",
      "Most of the town is in Maricopa County and part of it is in Pinal, a detail that affects property taxes and services. San Tan Mountain Regional Park, with more than 10,000 acres of desert, begins just to the south."
    ],
    feature: {
      name: "Queen Creek Olive Mill",
      body: [
        "This family business grows and presses its own olives, which is an unusual thing to do in a desert and turns out to be a sensible one, since the trees like dry heat. The 45-minute tour covers the whole process, along with how to tell a fresh oil from one that has sat too long on a shelf.",
        "Afterward there is a tasting, and then lunch at tables set beneath the olive trees, with bread and sandwiches that make good use of what you have just learned. Weekends in spring are busy. If you can come on a weekday, you will have a better choice of shade."
      ]
    },
    cards: {
      "San Tan Mountain Regional Park": "santan"
    }
  },
  "paradise-valley": {
    tagline: "Two mountains, large lots and Paolo Soleri’s bell foundry",
    lead: "Paradise Valley is a residential town of about 15 square miles between Phoenix and Scottsdale, with Camelback Mountain along its southern edge and Mummy Mountain in the middle. Visitors mostly come for its resorts, and for a foundry that has been casting bronze bells for decades.",
    about: [
      "Surveyors for a canal company were using the name by the 1880s, but for a long time there was little here beyond farms and grazing. The houses came after the Second World War, on lots of one to five acres, and the town incorporated in 1961 largely to keep its rule of one house to an acre.",
      "There is no downtown and very little commerce apart from the resorts. For groceries, offices and most restaurants, residents cross into Scottsdale or Phoenix, neither of which is more than a few minutes away."
    ],
    feature: {
      name: "Cosanti",
      body: [
        "Paolo Soleri came to Arizona to study with Frank Lloyd Wright and stayed to follow his own ideas. In the 1950s he began building this compound by pouring concrete over mounds of packed earth and then digging the earth away, leaving the domes and half-domes that still serve as the workshop and studio.",
        "Soleri paid for much of his work by making windbells, and the foundry still does. On weekday mornings you can usually stand a few yards back as molten bronze is poured into the molds. It is an extraordinary sight, and there is no better souvenir in the Valley than the result."
      ]
    },
    cards: {}
  },
  "fountain-hills": {
    tagline: "A town built around a fountain, on the far side of the McDowells",
    lead: "Fountain Hills is set in a bowl of desert on the eastern side of the McDowell Mountains, about 31 miles from downtown Phoenix. At the top of most hours a column of water climbs hundreds of feet above the lake at its center, and you can see it from all over town.",
    about: [
      "The land was part of a cattle ranch until Robert McCulloch’s company bought it and hired C.V. Wood to plan a town. They put in the fountain first, in 1970, to give people a reason to make the drive. The following year McCulloch finished rebuilding London Bridge at Lake Havasu City.",
      "The mountains separate the town from Scottsdale, and the Fort McDowell Yavapai Nation and the Salt River Pima-Maricopa Indian Community border it on the other sides. That has left it with unusually clear edges for a place so close to the city."
    ],
    feature: {
      name: "The Fountain",
      body: [
        "Three pumps working together can send the water to 560 feet, higher than the Washington Monument. On an ordinary day the town runs two of them, for a plume of around 300 feet that lasts about 15 minutes. Then it stops, the lake settles and the ducks return to what they were doing.",
        "A path of a little over a mile circles the lake, and one lap takes roughly as long as the wait for the next show. Choose a still day, because a sensor shuts the pumps off when the wind picks up. The restaurants along the Avenue of the Fountains are an easy walk from the water."
      ]
    },
    cards: {}
  },
  "cave-creek": {
    tagline: "Gold mines, steak houses and a creek that runs through the desert",
    lead: "Cave Creek lies 33 miles north of downtown Phoenix, where the desert begins to climb toward the mountains. Its main street has saloons, steak houses and hitching posts that still get some use, and a county preserve just beyond town has saguaros on the hills and running water below.",
    about: [
      "Soldiers from Fort McDowell settled here in 1870, and prospectors found gold in the hills within a few years. The mines never made anyone very rich, but they brought a road, and ranchers and then guest ranches followed it. The name comes from a cave beside the creek.",
      "The town incorporated in 1986, largely to keep control over how it grew. Carefree is immediately to the east and Scottsdale to the south, and Cave Creek has remained noticeably looser than either of them."
    ],
    feature: {
      name: "Cave Creek Museum",
      body: [
        "Out behind this small museum stands a ten-stamp mill from the Golden Reef Mine, about five miles away on Continental Mountain. Volunteers took it apart, moved it here and spent years putting it back into working order. When it runs, each of its ten 1,000-pound stamps rises and drops to crush the ore.",
        "You feel it through the ground before you have worked out where the noise is coming from. Demonstrations are held during the season, usually about once a month, so call ahead and time your visit to one. Inside, the galleries cover the ranches, the mines and the people who were here long before either."
      ]
    },
    cards: {}
  },
  "carefree": {
    tagline: "A planned desert town that tells time by the sun",
    lead: "Carefree was invented by two businessmen in the 1950s, who gave its streets names such as Easy Street and Ho Hum Road. It is small, quiet and carefully landscaped, with a desert garden at its center and Black Mountain directly behind.",
    about: [
      "K.T. Palmer and Tom Darlington had the idea, started selling land in 1955 and saw the first houses go up in 1958. They wanted a town that fitted around the boulders and saguaros instead of clearing them away, and the older streets still bend to avoid the rocks.",
      "It incorporated in 1984 so that Scottsdale could not annex it. Cave Creek is next door, and the two share a road and a good many customers, though one has saloons and the other has a sundial."
    ],
    feature: {
      name: "The Carefree Sundial",
      body: [
        "The architect Joe Wong and the solar engineer John Yellott designed this in 1959, when solar energy was still a curiosity. The dial is about 90 feet across, and its copper-clad arm rises 35 feet above the plaza, throwing a shadow wide enough for several people to stand in.",
        "Around it are four acres of desert garden, planted with labeled cactus and crossed by easy paths, which are at their best when the aloes bloom in late winter. The shops and cafés of the town center face the garden, so you can check the time against your phone and then have lunch."
      ]
    },
    cards: {}
  },
  "anthem": {
    tagline: "Daisy Mountain, a pair of lakes and a memorial aligned with the sun",
    lead: "Anthem is a planned community about 30 miles north of downtown Phoenix, below Daisy Mountain and Gavilan Peak. Its parks and lakes sit at the center, and beside them stands a veterans memorial that works, for one minute a year, like a clock.",
    about: [
      "Del Webb, the company behind Sun City, began building Anthem in 1998 on 5,856 acres of desert along Interstate 17. The ground climbs from about 1,760 feet to more than 2,400, which is enough to make the evenings slightly cooler than they are downtown.",
      "It is unincorporated, so for most of Anthem the county takes the place of a city government, and the community associations look after the parks. A smaller portion on the west side of the freeway is inside the Phoenix city limits."
    ],
    feature: {
      name: "Anthem Veterans Memorial",
      body: [
        "Five white pillars stand in a line, one for each branch of the armed forces, and each has an opening cut through it at a slightly different angle. At 11:11 in the morning on November 11, the sun passes through all five and forms a single circle of light on a mosaic of the Great Seal of the United States.",
        "The artist Renee Palmer-Jones designed it, and Jim Martin, an engineer who lived in Anthem, worked out the alignment to within a few seconds for the next hundred years. Thousands gather to see it on Veterans Day. On any other morning you are likely to have it nearly to yourself."
      ]
    },
    cards: {}
  },
  "litchfield-park": {
    tagline: "Citrus, palms and a 1929 resort in the middle of town",
    lead: "Litchfield Park covers about three square miles, 19 miles west of Phoenix, and it was laid out by a tire executive with a liking for gardens. Orange trees and tall palms line the older streets, and The Wigwam, his winter resort, still occupies the center of town.",
    about: [
      "Paul Litchfield of Goodyear Tire and Rubber came to the valley in 1916 looking for land to grow cotton for tires. The company needed somewhere for its visiting executives to stay, and the lodge it built for them grew into the resort.",
      "The town has remained small while Goodyear, Avondale and Glendale have expanded on every side of it. Much of the original planting survives, and the streets near the resort are pleasant to walk, which is less common in the West Valley than it should be."
    ],
    feature: {
      name: "The Wigwam",
      body: [
        "The lodge opened to the public on Thanksgiving Day in 1929, a month after the stock market crashed, and somehow lasted. It has the low adobe buildings, lawns and rose beds of an old winter estate, along with three golf courses, two of them shaped by Robert Trent Jones in the 1960s.",
        "You do not have to stay the night to enjoy it. Have lunch, look at the photographs in the original lodge and walk the grounds under the palms. In December the resort is covered in lights, and a good part of the West Valley comes to see them."
      ]
    },
    cards: {}
  },
  "tolleson": {
    tagline: "A small town on Van Buren Street, lit up after dark",
    lead: "Tolleson is a compact city on the west side of the Valley, just south of Interstate 10, with Phoenix on most of its borders. Its main street has been rebuilt for walking, and the town gives itself over to it twice a year, for a light parade in December and a carnival in spring.",
    about: [
      "Walter and Alethea Tolleson bought a 160-acre ranch at 91st Avenue and Van Buren Street in 1910 and divided it into lots two years later. The city incorporated in 1929, when the surrounding land was all in vegetables and cotton.",
      "Warehouses and distribution centers have replaced most of the fields, thanks to the freeway. The town center has kept its size, and with a little over 7,000 residents at the last census, it still works like a small town."
    ],
    feature: {
      name: "Paseo de Luces",
      body: [
        "The name means path of lights. The city took a stretch of Van Buren Street from 91st to 96th avenues, gave some of the traffic lanes back to people on foot and added lighting, so that a road people used to drive through has become somewhere to walk in the evening.",
        "Seven sculptures stand along it, developed with local students, and each one takes up a piece of the town’s history or traditions. Come at dusk, when the lights are on, and walk the whole length of it before dinner."
      ]
    },
    cards: {}
  },
  "el-mirage": {
    tagline: "A river town between Sun City and the White Tanks",
    lead: "El Mirage lies along the Agua Fria River, about 19 miles northwest of downtown Phoenix, with Surprise on one side and Youngtown on the other. It is a residential city, and the best of its outdoors is a short drive west in the White Tank Mountains.",
    about: [
      "Farm workers settled on the west bank of the river in the 1930s. They helped to build the canals and bring in the first crops, and the town that grew from their camps was one of the earliest communities in this part of the valley.",
      "The river is dry for most of the year, and the farmland around it has largely turned into neighborhoods. Grand Avenue, the old diagonal highway to Wickenburg, crosses the northern part of the city and remains the quickest way in and out."
    ],
    feature: {
      name: "White Tank Mountains",
      body: [
        "The mountains on the western horizon are a county park of nearly 30,000 acres. They are named for the pale granite basins, or tanks, that floods have scoured out of the canyon floors, and which hold water long after the rest of the desert has dried.",
        "Take the Waterfall Trail for petroglyphs and an easy path, or one of the longer routes up the ridges for a view back over the whole Valley. The nature center near the entrance is a sensible first stop, particularly with children, since the staff know what has been seen lately and where."
      ]
    },
    cards: {}
  },
  "youngtown": {
    tagline: "The small town that came before Sun City",
    lead: "Youngtown is a town of about a square and a half miles beside the Agua Fria River, 18 miles northwest of downtown Phoenix. Sun City is far better known, but this is where the idea of a planned retirement community was first tried.",
    about: [
      "Ben Schleifer opened it in 1954 on 320 acres of farmland, as the first planned retirement community in the United States, and 125 houses went up the following year. Del Webb’s much larger development arrived next door six years later.",
      "The age restriction was lifted in the late 1990s, and Youngtown is now an ordinary small town with an unusual history. Sun City lies along its eastern side and El Mirage across the river to the west."
    ],
    feature: {
      name: "Maricopa Lake Park",
      body: [
        "The lake was part of the original plan, and it is still the prettiest thing in town. Mature trees stand around the water, ducks and herons use it all winter, and the streets on either side are lined with the modest block houses that Schleifer’s first buyers moved into.",
        "It takes about twenty minutes to walk around, and few people from outside the neighborhood ever do. Pair it with the museum in Sun City, a few minutes away, and you will have seen both halves of a story that changed how a great many Americans retire."
      ]
    },
    cards: {}
  },
  "sun-city": {
    tagline: "The 1960 experiment that changed American retirement",
    lead: "Sun City is an unincorporated community for residents 55 and older, 16 miles northwest of downtown Phoenix. Seen from the air its streets form great circles. On the ground, golf carts share the road with cars, and the recreation centers are the heart of daily life.",
    about: [
      "It opened on January 1, 1960, on the site of a ghost town called Marinette, with five model homes, a shopping center, a recreation center and a golf course already finished. Del Webb’s company expected about 10,000 people over the first weekend, and 100,000 came.",
      "There is no city government. The county provides many of the services, and residents run the rest through their own organizations. Peoria, Youngtown, El Mirage and Surprise are the nearest neighbors."
    ],
    feature: {
      name: "Del Webb Sun Cities Museum",
      body: [
        "The museum is one of the five model homes that the crowds lined up to walk through in January 1960. Several of the rooms have been put back as they were, down to the kitchen, and the house is so small and plain that it takes a moment to grasp how radical the idea behind it was.",
        "The volunteers are the reason to go. Many of them live nearby, and they can tell you what the place was like in its early years, when the desert came up to the back fence. Hours are limited, so telephone before you set out."
      ]
    },
    cards: {}
  },
  "sun-city-west": {
    tagline: "Seven golf courses on an old cattle ranch",
    lead: "Sun City West is the community for residents 55 and older that Del Webb’s company built after filling Sun City, 23 miles northwest of downtown Phoenix. Its seven golf courses take up much of the map, and visitors can play them.",
    about: [
      "Part of the land had been the Lizard Acres cattle ranch, and building continued until 1997. Like its predecessor it is unincorporated, with no city government of its own, and residents pay for and manage the recreation centers themselves.",
      "Surprise surrounds it on three sides, and Loop 303 runs along the north, which has made the rest of the Valley much easier to reach than it was when the first houses were sold."
    ],
    feature: {
      name: "Public golf",
      body: [
        "The recreation centers run seven courses here, four of regulation length and three shorter ones, and they sell tee times to visitors. The Grandview course has the pedigree, having hosted the LPGA’s Legends tournament three years in a row, from 2012 to 2014.",
        "Prices are modest compared with the resorts across the Valley, particularly in the afternoon and from late spring onward. Residents book first, so you may have to be flexible about the hour. The shorter courses are ideal if you have a morning to fill and no wish to spend five hours on it."
      ]
    },
    cards: {}
  },
  "wickenburg": {
    tagline: "Gold, guest ranches and a river that comes up for air",
    lead: "Wickenburg is an old mining town on the Hassayampa River, 53 miles northwest of Phoenix. It has a Western museum that would do credit to a much larger place, a working rodeo ground and one of the greenest walks in the desert.",
    about: [
      "Henry Wickenburg, a German prospector, found the Vulture Mine in 1863, and it went on to produce more than $30 million worth of gold. The town grew up along the river, where there was water to process the ore and land to feed the miners.",
      "When mining declined, ranches began to take in winter guests, and Wickenburg was soon calling itself the dude ranch capital of the world. Horses are still a large part of life here. Most of the town is in Maricopa County, with its northern end in Yavapai."
    ],
    feature: {
      name: "Hassayampa River Preserve",
      body: [
        "For most of its hundred miles the Hassayampa flows out of sight beneath its own sand. Here, just south of town, bedrock forces it to the surface, and the desert gives way without warning to a tall forest of cottonwood and willow. The county has recorded 280 species of birds along this short stretch.",
        "The trails are level, and the loop around Palm Lake is only about half a mile. Go when the gate opens, while it is cool and the birds are busy, and bring binoculars if you own a pair. The cottonwoods turn gold late in the fall, weeks after the high country has finished."
      ]
    },
    cards: {}
  },
  "apache-junction": {
    tagline: "The front door to the Superstition Mountains",
    lead: "Apache Junction is 33 miles east of downtown Phoenix, at the point where the suburbs stop and the Superstition Mountains go straight up. The Apache Trail starts here and winds past a state park, a ghost town and a desert lake.",
    about: [
      "The town takes its name from the meeting of the Apache Trail and the Old West Highway. The trail itself was built in the early 1900s to haul supplies to Roosevelt Dam, and travelers soon began taking it for the scenery.",
      "Most of the city lies in Pinal County. State Route 88, which follows the old trail, leaves from its northeastern corner, and U.S. 60 connects it with the rest of the Valley in well under an hour outside the busy times."
    ],
    feature: {
      name: "Goldfield Ghost Town",
      photo: 'goldfield',
      body: [
        "Low-grade gold turned up here in 1892, and a richer strike the next year brought saloons, a school and well over a thousand people. By 1898 the vein had been lost, the post office had closed and the town had emptied. What you see now was rebuilt on the site, using old lumber and a good deal of affection.",
        "Ride the narrow-gauge train around the edge of town, take the tour through the mine and then sit on the saloon porch, facing the cliffs of the Superstitions. It is cheerfully touristy, and children enjoy it. The mountain behind it needs no help at all."
      ]
    },
    cards: {}
  },
  "gold-canyon": {
    tagline: "Superstition foothills, with a famous needle around the back",
    lead: "Gold Canyon lies along U.S. 60 on the southern side of the Superstition Mountains, just past Apache Junction. Its trailheads lead into the wilderness, and for two months each winter an entire Renaissance village comes to life down the road.",
    about: [
      "This is an unincorporated community of about 22 square miles in Pinal County, so the county provides many of the services that a city otherwise would. Houses are scattered through the foothills between the highway and the mountain.",
      "Peralta Regional Park, a newer county park of 498 acres, sits close by at the edge of the wilderness and has campsites and trails of its own. The mining towns of Superior and Globe are farther up the same highway."
    ],
    feature: {
      name: "Fremont Saddle on the Peralta Trail",
      photo: 'weavers',
      body: [
        "The trail climbs steadily for a little over two miles, past hoodoos and through a canyon that sometimes has water in it. You see nothing of what is coming. Then you step onto the saddle, and Weavers Needle, a thousand-foot column of rock, is standing directly in front of you.",
        "Treasure hunters have long insisted that the Needle’s shadow points to the Lost Dutchman’s gold. The climb is about 1,400 feet, which most reasonably fit hikers manage in two hours, and the last part of the drive is on a dirt road. Start early, because the parking area is not large."
      ]
    },
    cards: {}
  },
  "san-tan-valley": {
    tagline: "One of the newest towns in the country, beside a desert park",
    lead: "San Tan Valley is in northern Pinal County, southeast of Queen Creek. Its residents voted in 2025 to turn it into a town, which makes it one of the newest in the United States. The desert park it is named for lies just to the west.",
    about: [
      "For most of its short life this was an unincorporated area that filled with new houses faster than anyone had planned for. Proposition 495 passed in August 2025, a council was named, and the new town was set to take effect in July 2026.",
      "A new government takes time to set up, so ask who currently provides roads, policing and permits at any address you are considering. Queen Creek is the nearest town center, and Florence, the county seat, lies to the southeast."
    ],
    feature: {
      name: "San Tan Mountain Regional Park",
      body: [
        "More than 10,000 acres of low, rocky mountains and saguaro flats lie along the edge of town, with over 20 miles of trail for walkers, cyclists and riders. A small nature center by the entrance has maps and advice, and is worth a few minutes before you choose a route.",
        "The San Tan Trail makes a long, gentle loop, while the Goldmine Trail goes directly up the side of a mountain and comes down no more kindly. Both are at their finest in the last hour of the day. The gate closes at a set time, so check it before you start walking."
      ]
    },
    cards: {
      "Queen Creek Olive Mill": "queencreek"
    }
  },
  "florence": {
    tagline: "Adobe walls and an 1878 courthouse on the old Main Street",
    lead: "Florence is one of the oldest towns in this part of Arizona, laid out in 1866 beside a crossing of the Gila River. More than 25 buildings in its historic district are on the National Register, and on a weekday you can have Main Street almost to yourself.",
    about: [
      "Levi Ruggles, a veteran of the Civil War, chose the site and marked out the streets. The town became the seat of Pinal County, and builders used the material at hand, so many of the early houses and shops are thick-walled adobe.",
      "The territorial prison moved here from Yuma in the early 1900s, and corrections remain a large employer. The historic center has been spared most of the changes that came to other towns along the highway, which is precisely why it is worth the detour."
    ],
    feature: {
      name: "McFarland State Historic Park",
      body: [
        "This adobe building went up in 1878 as the first courthouse in Pinal County, and it later served as a jail and then as the county hospital. Few buildings of the period have survived in such good condition, and you can still see how the thickness of the walls keeps the rooms cool.",
        "The exhibits cover all three of its lives, along with that of Ernest McFarland, who practiced law in the county and went on to become a U.S. senator, governor and chief justice of the state supreme court. Start here and then walk south down Main Street, looking for the older adobe under the later storefronts."
      ]
    },
    cards: {}
  },
  "maricopa-city": {
    tagline: "A young city on an old stagecoach route",
    lead: "Maricopa is south of Phoenix in Pinal County, reached by a highway that crosses the Gila River Indian Community. The Ak-Chin Indian Community borders it on the south, and the best reason for a visitor to stop is the museum that the community runs about itself.",
    about: [
      "The name has moved about. It first belonged to Maricopa Wells, a watering stop on the Butterfield Overland Mail route, then to a railroad camp called Maricopaville, and finally to Maricopa Junction, where the present city stands.",
      "It remained a small farming and railroad town until the early 2000s, when home builders discovered it. It is now among the largest cities in the county. State Route 347 is the main road north and carries most of the commuters, so drive it at rush hour before you settle on a house."
    ],
    feature: {
      name: "Ak-Chin Him-Dak Eco-Museum",
      body: [
        "Him-Dak means way of life, and the museum was set up so that the community could keep and explain its own. Photographs, baskets and tools share the rooms with displays about the O’odham language and the community’s veterans, and many Ak-Chin members have had a hand in putting the exhibits together.",
        "It is small and informal, and conversations with the staff are often the best part of a visit. It normally opens on weekdays only, and hours can be short, so call first. The community also holds a Him-Dak celebration each April."
      ]
    },
    cards: {}
  },
  "casa-grande": {
    tagline: "Neon signs, mountain trails and a pool shaped like a baseball bat",
    lead: "Casa Grande is about halfway between Phoenix and Tucson, and most people see it only from the interstate. The old downtown rewards the few minutes it takes to get there, especially after dark, when the rescued neon signs are switched on.",
    about: [
      "It began in 1879 with the name Terminus, because that was where the Southern Pacific had stopped laying track. A year later it took the name of the ancient ruins nearby, which causes confusion to this day, since those are 20 miles away in Coolidge.",
      "Mining supported the town at first, and farming carried it after the mines slowed in the 1890s. It incorporated in 1915. Several blocks of early buildings remain near the tracks, along with a fine Mission-style high school that is now the city hall."
    ],
    feature: {
      name: "Neon Sign Park",
      body: [
        "When the motels and shops along the old highway closed, their signs usually went to the scrapyard. Marge Jantz and the downtown association began saving them instead. They won a national grant in 2018, and the next year they opened this small park with fourteen signs restored to working order.",
        "Most came from local businesses, though the Dairy Queen sign was rescued from Holbrook, on Route 66. The park is free and open every day, but there is little point in coming before sunset. Have dinner downtown first and then walk over as the tubes begin to buzz."
      ]
    },
    cards: {}
  },
  "coolidge": {
    tagline: "A great house that has been a mystery for seven centuries",
    lead: "Coolidge is a farming town on the flat land between Phoenix and Tucson. On its northern edge stands the Casa Grande, a four-story earthen building that was already old and abandoned when Spanish missionaries first described it in 1694.",
    about: [
      "The town was founded in 1925, while Coolidge Dam was going up on the Gila River, and both were named for the president. Water from the river turned the surrounding desert into cotton fields, and cotton has been grown here ever since.",
      "The ruins were protected long before that. In 1892 they became the first archaeological site in the country to be set aside by the federal government. Central Arizona College also has its main campus nearby."
    ],
    feature: {
      name: "Casa Grande Ruins National Monument",
      body: [
        "The ancestral Sonoran Desert people built the Great House in the 1300s, piling caliche mud into walls four feet thick at the base. Openings in the upper rooms line up with the sun and moon at certain times of the year, which suggests that someone was keeping a calendar. Nobody knows what else it was for.",
        "The steel canopy over it dates from 1932 and has become something of a landmark itself. Great horned owls sometimes nest in its beams. Entry is free, and a ranger-led walk through the winter season will tell you far more than the signs can, so time your stop for one if you are able."
      ]
    },
    cards: {}
  },
  "eloy": {
    tagline: "Skydivers overhead and a sharp peak beside the interstate",
    lead: "Eloy lies along Interstate 10 between Phoenix and Tucson, in flat cotton country with a great deal of sky. That sky is why people travel here from all over the world to jump out of airplanes, and Picacho Peak, just down the road, is why others stop to climb.",
    about: [
      "The town grew from a camp on the Southern Pacific Railroad, and one account holds that the name stands for East Line of Yuma. Cotton followed the railroad, and Eloy incorporated in 1949.",
      "It is about 65 miles from Phoenix and 50 from Tucson. In April 1862 one of the westernmost clashes of the Civil War took place at Picacho Pass, a few miles to the south, and signs along the park’s nature trail tell the story."
    ],
    feature: {
      name: "Picacho Peak State Park",
      body: [
        "The peak looks like a tower from the highway and feels like one from halfway up. The Hunter Trail starts on the north side and climbs to a saddle, drops down the back and then goes up the final faces with the help of steel cables bolted to the rock. It is about four miles, round trip, and most people need several hours.",
        "You can also enjoy the park without leaving the ground. In a wet year the slopes turn orange with poppies, usually around the middle of March, and the finest patches are close to the road. Weekend traffic during the bloom can back up to the interstate, so choose a weekday."
      ]
    },
    cards: {}
  },
  "arizona-city": {
    tagline: "A quiet lake community between two interstates",
    lead: "Arizona City is an unincorporated community near the junction of Interstates 8 and 10, about 60 miles from both Phoenix and Tucson. It has a lake, a golf course and very little traffic, and Picacho Peak rises on the southeastern horizon.",
    about: [
      "Jack McRae’s development company founded it in 1959, betting that people would want to live halfway between Arizona’s two largest cities. It covers about six square miles, laid out around a 48-acre lake.",
      "Long before that, the Anza expedition of 1775 passed through this area on its way to found San Francisco, and its route is now a national historic trail. The county serves as the local government, and Casa Grande has the nearest hospital and large stores."
    ],
    feature: {
      name: "Picacho Peak State Park",
      photo: 'picacho',
      body: [
        "The steep summit beside Interstate 10 has guided travelers across this desert for centuries, and it is less than half an hour from Arizona City. Reaching the top means pulling yourself up steel cables in places, with a drop beneath you, and it is a real undertaking in anything but cool weather.",
        "The shorter trails near the base are open to everyone. In a good spring they run through whole hillsides of poppies, usually at their height in the middle of March. The park also has a campground, and the stars above it are bright for somewhere so close to a freeway."
      ]
    },
    cards: {}
  },
  "tucson": {
    tagline: "Mountains on every side, and a food tradition thousands of years old",
    lead: "Tucson is the second largest city in Arizona, with mountains on every side and saguaro forests that begin at the edge of town. The cooking draws on the Sonoran Desert and on the Mexican border, about an hour to the south.",
    about: [
      "People have farmed along the Santa Cruz River here for more than 3,000 years, a record that helped persuade UNESCO to name Tucson a City of Gastronomy in 2015, the first in the United States. A Spanish presidio followed in 1775, and the adobe streets of Barrio Viejo are from the century after that.",
      "The University of Arizona gives the center much of its energy, and a streetcar line of 3.9 miles ties the campus to Fourth Avenue and downtown. The city sits at about 2,600 feet, more than a thousand feet above Phoenix, and usually runs several degrees cooler."
    ],
    feature: {
      name: "Mission San Xavier del Bac",
      photo: 'sanxavier',
      body: [
        "The white towers are visible from miles away across the fields of the Tohono O’odham Nation, one of them finished and the other, for reasons nobody can prove, left without its dome. The church was completed in 1797, when this was the northern frontier of New Spain, and it has served the same community since.",
        "Step inside and let your eyes adjust. Every surface is painted or carved, with saints in niches and angels on the arches, and conservators have spent decades cleaning away the candle smoke. Outside, on most weekends, families sell fry bread from stalls in the plaza. Dress with some respect, since it is a parish church."
      ]
    },
    cards: {
      "Sabino Canyon": "sabino"
    }
  },
  "oro-valley": {
    tagline: "Pusch Ridge, canyon pools and an old steam-powered ranch",
    lead: "Oro Valley is six miles north of Tucson, right against the western wall of the Santa Catalina Mountains. In the evening the cliffs of Pusch Ridge turn pink above the whole town, and the state park at its edge has trails for an easy hour or a hard day.",
    about: [
      "People lived at Honeybee Village, on the far northern side of the present town, for nearly 800 years, and the core of the site has been preserved. Oro Valley itself is much younger, having incorporated in 1974.",
      "Oracle Road, the main street in effect, runs the length of the town between the mountains and the Cañada del Oro wash. The Tortolita Mountains lie to the north, and Catalina State Park, with 5,500 acres of foothills and canyons, begins on the eastern side."
    ],
    feature: {
      name: "Romero Pools",
      body: [
        "The trail leaves Catalina State Park across a wide sandy wash and is easy for the first mile. Then it climbs, steeply and over rock, for the remaining 1.7 miles, with bighorn sheep country on the ridges above. At the top it drops to a creek that has carved a string of pools out of the granite.",
        "After winter storms and during the spring snowmelt the pools are full, cold and well worth the effort. By early summer they may be little more than puddles, so ask at the gate before you commit. Dogs are not allowed past the wilderness boundary, because of the sheep."
      ]
    },
    cards: {}
  },
  "marana": {
    tagline: "Saguaros by the thousand and four millennia of farming",
    lead: "Marana extends from the cotton fields along Interstate 10 to the canyons of the Tortolita Mountains, northwest of Tucson. The western half of Saguaro National Park is just to the south, with petroglyphs, scenic drives and dense stands of the cactus it is named for.",
    about: [
      "People have lived along this part of the Santa Cruz River for about 4,200 years, and some of the oldest known canals in North America were found nearby. Farming never quite stopped, and you can still see cotton in flower beside the freeway in summer.",
      "The modern town covers about 121 square miles, mainly in Pima County with a small part in Pinal. Much of the newer building has gone to Dove Mountain, a planned community with golf courses and trailheads in the foothills."
    ],
    feature: {
      name: "Signal Hill",
      photo: 'saguarosunset',
      body: [
        "A path of about a quarter mile climbs from a picnic area to the top of this small, dark hill, and the boulders at the summit are covered with around 200 petroglyphs. The Hohokam made them, between roughly 550 and 1,550 years ago. The large spiral facing the trail is the one in all the photographs.",
        "The stone picnic shelters below were built by the Civilian Conservation Corps. You reach them on the Bajada Loop Drive, a graded dirt road that ordinary cars can manage, which passes through thousands of saguaros. Do it in the late afternoon and stay for sunset, as people have presumably been doing here for a very long time."
      ]
    },
    cards: {}
  },
  "sahuarita": {
    tagline: "A missile silo, a copper mine and a lake for fishing",
    lead: "Sahuarita is 15 miles south of Tucson on the way to Mexico, between the Tohono O’odham Nation and Green Valley. Two of the more unusual tours in Arizona are close by, one down into a Cold War missile silo and the other out to the rim of a copper mine.",
    about: [
      "The settlement dates from 1911 and incorporated in 1994. Pecan trees are its other distinguishing feature: the orchards along the Santa Cruz River here are among the largest in the world, and Interstate 19 passes beside mile after mile of them.",
      "Newer neighborhoods lie to the west of the groves, around a man-made lake. Interstate 19 is the only highway in the country with its distances posted in kilometers, so do not be alarmed by the signs."
    ],
    feature: {
      name: "Titan Missile Museum",
      body: [
        "For two decades, crews of four worked around the clock beneath this patch of desert, waiting for an order to launch a nuclear missile at a target they were never told. Eighteen such silos ringed Tucson. The rest were destroyed when the program ended, and this one was kept, with an unarmed Titan II still standing in place.",
        "The tour goes down 55 steps and through three-ton blast doors to the control room, where a guide takes the group through the launch procedure up to the turning of the keys. It is calm, exact and quite chilling. Reserve a place, and if stairs are difficult, ask what the current alternatives are."
      ]
    },
    cards: {}
  },
  "green-valley": {
    tagline: "Below the Santa Ritas, beside a canyon famous for its birds",
    lead: "Green Valley is an unincorporated retirement community 20 miles south of Tucson and 40 miles north of the Mexican border. The Santa Rita Mountains rise to the east, and Madera Canyon, on their near side, draws birdwatchers from around the world.",
    about: [
      "The community is made up of 59 homeowner associations on the western side of the Santa Cruz River. Many of them have age restrictions and each has its own rules, so the association matters here at least as much as the house.",
      "Large copper mines work the hills to the west, and their terraced waste rock is a prominent part of the view. To the east there is only ranch land, and then the mountains, which reach 9,453 feet at the summit of Mount Wrightson."
    ],
    feature: {
      name: "Madera Canyon",
      body: [
        "A road climbs from the desert grassland into this canyon and, in a few miles, takes you to a creek shaded by sycamores and oaks at around 5,000 feet. More than 250 species of birds have been recorded, including 15 kinds of hummingbird. The one that people cross oceans for is the elegant trogon, green above and red below.",
        "You need not know anything about birds to enjoy it. Sit on a bench at the Santa Rita Lodge, where a dozen or more feeders are kept filled for visitors, and they will come to you. Afterward walk a section of the creek trail, or, if you have the whole day and strong legs, go on up toward Mount Wrightson."
      ]
    },
    cards: {}
  },
  "south-tucson": {
    tagline: "One square mile of murals and family restaurants",
    lead: "South Tucson is a separate city of about one square mile, completely surrounded by Tucson. Its Mexican restaurants are the reason to come, many of them family businesses that have been on the same corner for generations.",
    about: [
      "Property owners along South Sixth Avenue formed the city in 1936 so that Tucson could not annex them. The vote was 52 to 35. The county dissolved the city in 1938 after a petition, and the following year residents voted it back into existence, by 70 to 63.",
      "It has its own mayor, council and police, and murals cover many of the walls along Fourth and Sixth avenues. Downtown Tucson is only a mile or so to the north, which makes it an easy place to go for dinner from almost anywhere in the city."
    ],
    feature: {
      name: "Mi Nidito",
      body: [
        "Ernesto and Alicia Lopez opened the restaurant in 1952, their family ran it until 2024, and the wait for a table has been part of the experience for about as long. In 1999 Bill Clinton came for dinner while he was president and ordered a good deal of the menu. What he ate is now listed on it as the President’s Plate.",
        "Come early or on a weeknight, put your name down and look over the photographs of other well-known customers while you wait. The cooking is Sonoran, which means flour tortillas, grilled beef and mild red chile, and the portions are generous. It closes for part of the week, so check the days."
      ]
    },
    cards: {
      "Mission San Xavier del Bac": "sanxavier"
    }
  },
  "catalina": {
    tagline: "Between a state park and a glass-walled world",
    lead: "Catalina is an unincorporated community north of Oro Valley, on the high ground behind the Santa Catalina Mountains. The state park of the same name is just to the south, and the glass pyramids of Biosphere 2 are a short drive to the north.",
    about: [
      "Much of the land once belonged to Golder Ranch, which Lloyd Golder III assembled in the 1950s, and the area still has room for horses. At more than 3,000 feet it is a little higher and cooler than Tucson.",
      "The county provides local services, since there is no city government. Oracle Road is the main route in both directions, south to Oro Valley and Tucson, and north to the old mining and ranching town of Oracle."
    ],
    feature: {
      name: "Biosphere 2",
      body: [
        "In September 1991 eight people walked into this sealed glass structure, shut the door and stayed for two years. They grew their own food, recycled their air and water and quarreled famously. Oxygen ran low and had to be added, and the project was ridiculed at the time, though it taught scientists a great deal.",
        "The University of Arizona now uses it for research on water and climate. The tour goes through a rainforest, past a million-gallon indoor ocean and down to the machinery that kept it all alive, including a vast rubber lung that allowed the air to expand in the heat. Plan on at least two hours."
      ]
    },
    cards: {}
  },
  "vail": {
    tagline: "Caves, cactus and a stretch of the Arizona Trail",
    lead: "Vail is an unincorporated community 24 miles southeast of Tucson, at the foot of the Rincon Mountains. It is surrounded by things to see, including a dry limestone cave, the eastern half of Saguaro National Park and a section of the trail that crosses the state.",
    about: [
      "It started as a siding and water stop on the Southern Pacific Railroad and was named for Edward and Walter Vail, brothers who ranched here in the late 1800s. Their Empire Ranch grew to cover an enormous territory to the south.",
      "Voters turned down incorporation in 2013 and again in 2023, so Pima County remains the local government. Interstate 10 passes just to the south, and the ground rises steadily toward the mountains on the north and east."
    ],
    feature: {
      name: "Cactus Forest Loop Drive",
      photo: 'saguaroeast',
      body: [
        "Eight miles of paved road wind through the foothills of the Rincons, in the older and quieter half of Saguaro National Park. Many of these cactus are well over a century old, since a saguaro may take 50 years or more to grow its first arm, and they stand about on the slopes like a crowd waiting for something.",
        "The road is one way for most of its length, and cyclists love it, so keep your speed down. Stop at the short Desert Ecology Trail to learn how everything here survives. The last two hours of light are the best of the day, and in late May and June the saguaros carry crowns of white flowers."
      ]
    },
    cards: {}
  }
};
