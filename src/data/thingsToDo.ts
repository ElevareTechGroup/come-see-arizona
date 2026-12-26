import { photoSrc } from './photos';
import { CITY_THINGS } from './cityThings';
import type { ThingToDo } from './cityThings';

// Statewide "Things to do" pages. Checked in December 2026.
// Dates, closures and prices here expire. Recheck them when the events are rechecked.

export interface StatewideThing extends ThingToDo {
  /** town or area shown under the name */
  place: string;
}

export interface ThingsToDoCategory {
  slug: string;
  name: string;
  /** page heading */
  title: string;
  tagline: string;
  metaDescription: string;
  heroImage: string;
  /** the short version, for someone who reads nothing else */
  answer: string;
  intro: string[];
  groups: { heading: string; items: StatewideThing[] }[];
  relatedCategories: string[];
  faqItems: { question: string; answer: string }[];
}

/** Reuses the tip and directions from the city pages, so a changed date is fixed in one place. */
function fromCity(city: string, name: string, place: string, detail: string): StatewideThing {
  const thing = CITY_THINGS[city]?.find((t) => t.name === name);
  if (!thing) throw new Error('No city entry for ' + city + ': ' + name);
  return { ...thing, place, detail };
}

export const THINGS_TO_DO_CATEGORIES: ThingsToDoCategory[] = [
  {
    slug: "outdoor-adventures",
    name: "Hiking and Outdoors",
    title: "Hiking and the Outdoors in Arizona",
    tagline: "Desert summits, canyon trails and lakes, with what is open this season",
    metaDescription: "Where to hike, paddle and climb across Arizona, with what is closed right now, when to go and directions to each trailhead.",
    heroImage: photoSrc('southmountain'),
    answer: "From October to April the best hiking is in the desert around Phoenix and Tucson. When the low country passes 100 degrees, move up to Flagstaff or the Mogollon Rim, where the trails begin in pine forest and the afternoons are far cooler.",
    intro: [
      "The state runs from near sea level along the Colorado River at Yuma to 12,633 feet at the summit of Humphreys Peak, so the elevation of a trail tells you more about the day ahead than its length does. In February you can find snow at one trailhead and people in shorts at another two hours away.",
      "Heat is the thing visitors most often misjudge. Phoenix closes the Camelback trails during the day under an extreme heat warning, and rescues are common on ordinary warm days as well. Start at sunrise, turn around when half your water is gone, and leave dogs at home from May through September.",
    ],
    groups: [
      { heading: "Around Phoenix", items: [
        fromCity('phoenix', "Camelback Mountain", "Phoenix", "Two trails reach the 2,704-foot summit, and neither is an easy walk. Echo Canyon, on the west side, climbs roughly 1,280 feet in a little over a mile, with handrails set into the steepest rock. Cholla, on the east, is longer and gentler for the first half, then narrows to a scramble along an exposed ridge."),
        fromCity('scottsdale', "McDowell Sonoran Preserve", "Scottsdale", "More than 30,000 acres of protected desert sit inside the Scottsdale city limits. The Gateway Trailhead is the easiest introduction: within a few minutes the houses drop out of sight and the path runs among saguaros and granite boulders."),
        fromCity('apache-junction', "Lost Dutchman State Park", "Apache Junction", "The trails here run directly at the cliffs of the Superstition Mountains. Siphon Draw is a manageable four miles round trip, while the continuation to the Flatiron is a steep scramble that takes most hikers the better part of a day."),
        fromCity('mesa', "Wind Cave Trail", "Mesa", "This three-mile round trip in Usery Mountain Regional Park climbs the face of Pass Mountain to a shallow alcove in the rock, with the East Valley laid out below. The grade is steady, which makes it a good first desert summit."),
        fromCity('mesa', "Salt River Tubing", "Northeast of Mesa", "On a hot weekend this is where much of the Valley goes. You rent a tube, ride a shuttle upstream and spend a few hours drifting back between desert cliffs, sometimes past wild horses grazing at the edge of the river."),
        fromCity('peoria', "Lake Pleasant", "North of Peoria", "A large reservoir in open desert northwest of Phoenix, with more than 100 miles of shoreline. You can rent a boat, camp beside the water or take a scuba class, and on weekdays the quieter coves are often empty."),
      ] },
      { heading: "Sedona, Flagstaff and the Grand Canyon", items: [
        { name: "Cathedral Rock", place: "Sedona", detail: "From a distance the climb looks improbable. The trail covers only about six tenths of a mile each way, but it gains more than 700 feet over open sandstone, following stone cairns up ledges and through one steep crack where most people use their hands. Shoes with good grip matter more here than fitness.", tip: "On days the free Sedona Shuttle runs, the parking lot here is closed. Check the Coconino National Forest alerts too, since storms and floods have closed trails around Sedona this year.", destination: "Cathedral Rock Trailhead, Sedona, AZ" },
        { name: "Bright Angel Trail", place: "Grand Canyon South Rim", detail: "The best-known path into the Grand Canyon drops from the village in long switchbacks. For a day hike, go as far as Mile-and-a-Half Resthouse and turn around there, allowing about twice as long for the climb out as for the descent.", tip: "A flash flood in August 2026 took out most of the footbridges over Bright Angel Creek at the bottom. Check the park’s alerts before planning anything longer.", destination: "Bright Angel Trailhead, Grand Canyon Village, AZ" },
        { name: "Humphreys Peak", place: "Flagstaff", detail: "The highest point in Arizona is about ten miles round trip from the Snowbowl trailhead. The upper section crosses loose volcanic rock above the tree line, where the wind can be fierce and there is nowhere to shelter from a storm.", tip: "In July and August be off the summit by noon, before the lightning. In winter you need a backcountry permit.", destination: "Humphreys Peak Trailhead, Flagstaff, AZ" },
      ] },
      { heading: "Southern Arizona", items: [
        { name: "Chiricahua National Park", place: "Southeast of Willcox", detail: "Erosion has carved thousands of stone columns from volcanic rock in this remote corner of the state, some balanced on bases that look too narrow to hold them. The 3.3-mile Echo Canyon loop walks among them. Long a national monument, it became a national park on October 20, 2026.", tip: "Word is out and the small lots fill. Come early or on a weekday.", destination: "Chiricahua National Monument Visitor Center, Willcox, AZ" },
        fromCity('tucson', "Sabino Canyon", "Tucson", "A narrow paved road climbs nearly four miles into the Santa Catalina Mountains here, closed to private cars and crossing the creek on stone bridges built during the 1930s. When snow melts on Mount Lemmon, or after a strong summer storm, water runs over the tops of the bridges and walkers take off their shoes to get across."),
        fromCity('oro-valley', "Romero Pools", "North of Tucson", "In Catalina State Park, a trail of 2.8 miles each way climbs into the Santa Catalinas to a series of rock pools. They are at their best after winter rain or snowmelt and can shrink to very little in a dry spell."),
        fromCity('eloy', "Picacho Peak State Park", "Between Phoenix and Tucson", "The pointed summit beside Interstate 10 is steeper than it looks, and steel cables help with the final pitches of the Hunter Trail. In a wet spring the lower slopes turn orange with poppies, which you can see without climbing at all."),
      ] },
    ],
    relatedCategories: ["day-trips", "tours", "golf"],
    faqItems: [
      { question: "Is the West Fork of Oak Creek open?", answer: "No. The Forest Service closed the West Fork trail near Sedona after flooding, and the current order runs through February 28, 2027. It has been extended before, and entering the closed area can bring a fine, so check the Coconino National Forest alerts before planning around it." },
      { question: "Which trails near Phoenix are easy?", answer: "The Treasure Loop at Lost Dutchman State Park and the Waterfall Trail in the White Tank Mountains are both good choices. Hole-in-the-Rock, in Papago Park, is steep but takes only a few minutes and has one of the better sunset views in the city." },
      { question: "How do I get to Havasu Falls?", answer: "You need a reservation from the Havasupai Tribe, made months ahead, because day hikes are not allowed. In 2026 a campground permit cost $455 per person and early booking opened in late January. When we checked in December 2026 the tribe had not yet announced dates or prices for 2027." },
      { question: "When do the wildflowers bloom?", answer: "In a good year the low desert blooms from late February through March, and Picacho Peak is usually at its best around the middle of March. Everything depends on winter rain, and after a dry winter there may be very little to see." },
    ],
  },
  {
    slug: "golf",
    name: "Golf",
    title: "Golf in Arizona",
    tagline: "Public courses from city layouts to desert resorts, and the best months to play them",
    metaDescription: "Public golf courses across Arizona worth the green fee, when prices drop, and why so many courses close in September and October.",
    heroImage: photoSrc('mccormick'),
    answer: "January through April brings the best weather and the highest green fees. Many courses close for two or three weeks in September or October to seed winter grass, so call before you book a fall trip. Every course on this page takes public tee times.",
    intro: [
      "GolfLink lists 368 courses in Arizona, 276 of them public or municipal, which means that even the best known layouts are usually open to anyone willing to pay. On a desert course the turf ends abruptly and the cactus begins, so play from a set of tees that lets you keep the ball on the grass.",
      "If price matters more than weather, consider summer. Rates fall sharply once the heat arrives, and a round that starts before six is finished by late morning. Drink before you feel thirsty, and take the cart even if you normally walk.",
    ],
    groups: [
      { heading: "Scottsdale and the East Valley", items: [
        fromCity('scottsdale', "TPC Scottsdale", "Scottsdale", "The Stadium Course is home to the WM Phoenix Open, and the public can book it for most of the year. Without its grandstands the famous 16th is a short par 3 in open desert, though it is hard to stand on the tee without imagining the noise."),
        { name: "We-Ko-Pa Golf Club", place: "Fort McDowell", detail: "Two courses run across Fort McDowell Yavapai land northeast of Scottsdale, with no houses along the fairways and mountains on every side. Golfweek’s 2026 ranking placed the Saguaro course first among Arizona’s public layouts.", destination: "We-Ko-Pa Golf Club, Fort McDowell, AZ" },
        { name: "Troon North", place: "North Scottsdale", detail: "Tom Weiskopf and Jay Morrish designed the Monument course, which opened in 1990 and helped establish the style that north Scottsdale is now known for: narrow ribbons of green laid through desert that has otherwise been left alone. Its name comes from the enormous boulder in the middle of the third fairway, which leaves you to choose a side.", tip: "In 2026 the courses closed one after the other from late September to late October.", destination: "Troon North Golf Club, Scottsdale, AZ" },
        { name: "Talking Stick", place: "Salt River Pima-Maricopa Indian Community", detail: "Bill Coore and Ben Crenshaw designed both courses on Salt River Pima-Maricopa land. The O’odham is the more demanding of the two, generous from the tee and increasingly difficult the closer you get to the green.", destination: "Talking Stick Golf Club, Scottsdale, AZ" },
        fromCity('paradise-valley', "The Short Course at Mountain Shadows", "Paradise Valley", "Eighteen par 3 holes, from 75 to 193 yards, sit directly beneath Camelback Mountain. A round takes a fraction of the usual time, which makes it ideal for an arrival day or for players who are still learning."),
      ] },
      { heading: "Phoenix, the West Valley and Maricopa", items: [
        { name: "Papago Golf Club", place: "Phoenix", detail: "Phoenix opened its municipal showpiece in 1963 on land beside the red buttes of Papago Park. William F. Bell designed it on a generous scale, with broad fairways and mature trees, and in 1971 it hosted the U.S. Amateur Public Links championship. Arizona State University’s golf teams now practice here.", tip: "Phoenix residents with a city golf card pay less. Everyone else pays a rate that moves with demand.", destination: "Papago Golf Club, Phoenix, AZ" },
        fromCity('litchfield-park', "The Wigwam", "Litchfield Park", "Paul Litchfield of Goodyear Tire opened this resort on Thanksgiving Day in 1929, and it still has the feel of an old winter estate. Three golf courses surround the grounds, which are worth a walk even if you came only for lunch."),
        { name: "Quintero", place: "Northwest of Peoria", detail: "This one takes some effort to reach, in the hills northwest of Peoria, and the isolation is much of the appeal. It reopened in November 2025 after its original architect, Rees Jones, rebuilt the greens.", destination: "Quintero Golf Club, Peoria, AZ" },
        { name: "Ak-Chin Southern Dunes", place: "Maricopa", detail: "South of the Valley, on Ak-Chin Indian Community land, the desert gives way to a wide, open course with a great many bunkers. It looks and plays more like the Sand Hills than Scottsdale, and the wind can be a factor.", tip: "A new clubhouse is due in spring 2027, so expect some construction until then.", destination: "Ak-Chin Southern Dunes Golf Club, Maricopa, AZ" },
      ] },
      { heading: "Sedona and Tucson", items: [
        { name: "Sedona Golf Resort", place: "Village of Oak Creek", detail: "Few people think to bring clubs to Sedona, which is a pity. This course in the Village of Oak Creek rises and falls with the land, and the red rock formations stay in view for most of the round. The tenth is the hole people remember, a par 3 with Cathedral Rock standing behind the green.", destination: "Sedona Golf Resort, 35 Ridge Trail Dr, Sedona, AZ" },
        { name: "Ventana Canyon", place: "Tucson", detail: "The third hole on the Mountain course measures only 107 yards, from one rocky ledge to another across a ravine filled with saguaros. The rest of the course follows the foothills of the Santa Catalinas on Tucson’s north side.", tip: "The two courses swap between members and the public from day to day. Ask which one is yours.", destination: "Ventana Canyon Golf & Racquet Club, Tucson, AZ" },
      ] },
    ],
    relatedCategories: ["spa-and-wellness", "sports", "outdoor-adventures"],
    faqItems: [
      { question: "When is the WM Phoenix Open?", answer: "Tournament week runs from February 8 to 14, 2027, at TPC Scottsdale. The four competitive rounds begin on Thursday, February 11, and finish on Sunday, February 14." },
      { question: "What does a round cost?", answer: "Prices swing widely by month. Listings we saw in 2026 ranged from about $130 for a July round at Sedona Golf Resort to about $380 at Quintero. City courses cost less, and afternoon tee times are usually cheaper than mornings." },
      { question: "Why are courses closed in the fall?", answer: "The summer grass turns brown in winter, so most low desert courses plant ryegrass over it in September or October and close while it grows in. If you play during the first week after a course reopens, expect soft fairways and carts restricted to the path." },
    ],
  },
  {
    slug: "arts-and-culture",
    name: "Arts and Culture",
    title: "Arts and Culture in Arizona",
    tagline: "Great museums, Spanish missions and the Native cultures at the heart of the state",
    metaDescription: "Arizona museums, galleries and historic places worth your time, with the free days, the closed days and what changed at First Friday.",
    heroImage: photoSrc('taliesin'),
    answer: "With one day in Phoenix, choose either the Heard Museum or the Musical Instrument Museum and give it a full morning. In Scottsdale, reserve a tour of Taliesin West. In Tucson, begin at Mission San Xavier del Bac.",
    intro: [
      "Arizona is home to 22 federally recognized tribes, and its best museums begin with them. Visit the Heard or the Museum of Northern Arizona early in your trip if you can, because the ruins, trading posts and landscapes you see afterward will mean a good deal more.",
      "Check opening days before you drive. Several of these places close on Mondays or Tuesdays, while others are free or pay what you wish on one evening a week. The questions at the bottom of the page list the regular ones.",
    ],
    groups: [
      { heading: "Phoenix and Scottsdale", items: [
        fromCity('phoenix', "Heard Museum", "Phoenix", "Dwight and Maie Heard founded this museum in 1929 to house their own collection, and it has since become one of the country’s leading institutions for American Indian art. Historic pottery, weaving and katsina dolls share the galleries with work by artists who are active now, which keeps the subject firmly in the present."),
        fromCity('phoenix', "Musical Instrument Museum", "North Phoenix", "Instruments from more than 200 countries and territories fill the galleries, and a headset plays each one as you approach its display. It sounds like a gimmick until you look up and find that two hours have passed."),
        { name: "Phoenix Art Museum", place: "Phoenix", detail: "The collection ranges from the American West to contemporary fashion. Do not leave without seeing Yayoi Kusama’s firefly room, a dark mirrored space hung with small lights, and give your eyes a minute to adjust once you are inside.", tip: "Pay what you wish on Wednesdays from 3 to 8.", destination: "Phoenix Art Museum, 1625 N Central Ave, Phoenix, AZ" },
        { name: "S’edav Va’aki Museum", place: "Phoenix", detail: "A platform mound and sections of ancient canal survive here, a short distance from the airport. The people who built them farmed this valley for centuries, and later settlers dug some of their own canals along the same lines. The museum was formerly called Pueblo Grande.", tip: "Closed Tuesdays and Wednesdays.", destination: "S'edav Va'aki Museum, 4619 E Washington St, Phoenix, AZ" },
        fromCity('scottsdale', "Taliesin West", "Scottsdale", "Frank Lloyd Wright began his winter home and studio in 1937 and kept revising it for the rest of his life. The walls are desert rock set in concrete, and the low rooms were designed around the light. It can be seen only on a tour."),
        { name: "Western Spirit: Scottsdale’s Museum of the West", place: "Old Town Scottsdale", detail: "Saddles, spurs and frontier objects are shown beside paintings and Native art in a handsome modern building in Old Town. A new wing opened in March 2026.", tip: "Open until 8 on Thursdays from November through April, the same night as ArtWalk.", destination: "Western Spirit Scottsdale's Museum of the West, 3830 N Marshall Way, Scottsdale, AZ" },
        fromCity('scottsdale', "ArtWalk in Old Town", "Scottsdale", "Galleries along Main Street and Marshall Way stay open on Thursday evenings, as they have for decades. There is no ticket and no set route, and gallery owners have more time to talk than they do during the day."),
        fromCity('paradise-valley', "Cosanti", "Paradise Valley", "Before Arcosanti, Paolo Soleri built this cluster of earth-cast domes in Paradise Valley as his home and workshop. The foundry still operates, and on pouring days you can stand a few yards away while molten bronze becomes windbells."),
      ] },
      { heading: "Up north", items: [
        { name: "Museum of Northern Arizona", place: "Flagstaff", detail: "This is the best preparation for the Colorado Plateau, with galleries on its geology, fossils, archaeology and living cultures. It sits on the road from Flagstaff to the Grand Canyon, so plan an hour or two on the way up.", tip: "Open daily from 10 to 5.", destination: "Museum of Northern Arizona, 3101 N Fort Valley Rd, Flagstaff, AZ" },
        { name: "Hopi Cultural Center", place: "Second Mesa", detail: "On Second Mesa, in the heart of the Hopi villages, you will find a museum, a small hotel and a restaurant serving Hopi dishes. Artists sell from nearby galleries and from their homes, often with a sign by the road.", tip: "Put the camera away. Photography is not allowed in the villages.", destination: "Hopi Cultural Center, Second Mesa, AZ" },
        { name: "Arcosanti", place: "Near Cordes Junction", detail: "In 1970 the Italian architect Paolo Soleri, who had come to Arizona to study with Frank Lloyd Wright, began building an experimental town on a mesa north of Phoenix. He pictured several thousand people living closely together without cars. Only a small part was ever finished: a group of concrete vaults, domes and apartments above a dry canyon.", tip: "Tours sell out, so book before you leave.", destination: "Arcosanti, 13555 S Cross L Rd, Mayer, AZ" },
      ] },
      { heading: "Tucson and the south", items: [
        fromCity('tucson', "Mission San Xavier del Bac", "South of Tucson", "The church was built between 1783 and 1797 on a site where Father Eusebio Kino had founded a mission a century earlier. From the outside it is a study in white plaster and carved brick. Inside, the walls, the dome and the great altarpiece are crowded with painted saints, angels and curtains made of plaster."),
        { name: "Tucson Museum of Art", place: "Downtown Tucson", detail: "Art of the Americas is the strength here, from ancient ceramics to contemporary Latin American work. Admission takes in a group of historic adobe houses on the same block, among the oldest in the city.", tip: "Closed Mondays and Tuesdays. Pay what you wish on the first Friday of the month.", destination: "Tucson Museum of Art, 140 N Main Ave, Tucson, AZ" },
        { name: "Tubac Festival of the Arts", place: "Tubac", detail: "For five days in February, artists from around the country line the streets of a village that is largely made up of galleries already. It is free to walk through, and parking is the only real difficulty.", tip: "Next: February 10 to 14, 2027.", destination: "Tubac, AZ 85646" },
      ] },
    ],
    relatedCategories: ["shopping", "day-trips", "family-fun"],
    faqItems: [
      { question: "Is First Friday still happening on Roosevelt Row?", answer: "Yes, in a different form. The street market was suspended in April 2026, and in September the Phoenix City Council approved a one-year trial that began on October 2, 2026. The streets now stay open to cars while vendors set up in courtyards and on patios. Galleries keep their own hours." },
      { question: "Is the Scottsdale ArtWalk free?", answer: "Yes. Galleries along Main Street and Marshall Way stay open on Thursday evenings, and no ticket is needed." },
      { question: "Which museums have a free or cheap day?", answer: "The Heard Museum is free on first Friday evenings except in March. Phoenix Art Museum is pay what you wish on Wednesdays from 3 to 8, and Tucson Museum of Art offers the same on the first Friday of the month. Special exhibitions may cost extra." },
    ],
  },
  {
    slug: "family-fun",
    name: "Family Fun",
    title: "Things to Do With Kids in Arizona",
    tagline: "Zoos, caverns, trains and planetariums, with a plan for the hot months",
    metaDescription: "Where to take kids in Arizona: zoos, trains, caves and indoor places for hot days, with the age limits and closed days to know first.",
    heroImage: photoSrc('goldfield'),
    answer: "Plan outdoor visits for opening time and be somewhere cool by noon. From June to September, build each day around water or air conditioning. Kartchner Caverns and the winter trains sell out, so reserve those before anything else.",
    intro: [
      "Distances in Arizona are longer than they look on a map, and one large outing a day is usually enough with children. The Valley alone has a week’s worth of options without a long drive. The places farther north and south are arranged to break up the trip to the Grand Canyon or Tucson.",
      "Check age and height rules before you promise anything. One of the cave tours below does not admit young children at all, and several places shorten their hours or close on weekdays outside the school holidays.",
    ],
    groups: [
      { heading: "In the Valley", items: [
        { name: "Phoenix Zoo", place: "Papago Park, Phoenix", detail: "The zoo opened in 1962 among the red buttes of Papago Park, and it soon took on a job of real importance. In the 1960s a group of nine Arabian oryx was brought here to breed as the species disappeared from the wild. By 1972 there were none left outside captivity, and animals descended from that herd later helped return the oryx to the Middle East.", tip: "ZooLights runs nightly through January 15, 2027.", destination: "Phoenix Zoo, 455 N Galvin Pkwy, Phoenix, AZ" },
        { name: "OdySea Aquarium and Butterfly Wonderland", place: "Scottsdale", detail: "Two attractions share a parking lot on Scottsdale’s eastern edge. At the aquarium, one theater turns slowly past a series of large tanks while you stay in your seat. Next door, thousands of butterflies fly free in a warm glass conservatory.", tip: "See the butterflies first. They close earlier.", destination: "OdySea Aquarium, 9500 E Via de Ventura, Scottsdale, AZ" },
        { name: "Arizona Science Center", place: "Downtown Phoenix", detail: "Several floors of downtown Phoenix are given over to things children can push, climb and take apart, with a planetarium for a rest in the dark. Allow three hours, or longer if the weather is hot and nobody wants to leave.", tip: "Closed most Mondays. Check the calendar.", destination: "Arizona Science Center, 600 E Washington St, Phoenix, AZ" },
        fromCity('mesa', "Arizona Museum of Natural History", "Mesa", "Animated dinosaurs roam a three-story indoor mountain in downtown Mesa, and a flash flood pours down the rock every half hour. There is also an area where younger children can dig for fossils."),
        fromCity('litchfield-park', "Wildlife World Zoo and Aquarium", "Litchfield Park", "More than 600 species live at this West Valley zoo, and a single ticket covers the safari park and the aquarium. Because it opens every day of the year, it is a dependable choice on holidays."),
        { name: "LEGOLAND Discovery Center and SEA LIFE", place: "Arizona Mills, Tempe", detail: "Both sit inside Arizona Mills mall in Tempe, so you can spend most of a summer day going from one to the other without stepping into the heat. The building areas suit children up to about ten.", tip: "A combined ticket costs less than two.", destination: "Arizona Mills, 5000 S Arizona Mills Cir, Tempe, AZ" },
        { name: "Golfland Sunsplash", place: "Mesa", detail: "Mesa’s long-running water park adds something most years, and the Riptide slide opened in 2026. When the slides close for the season, the miniature golf and arcade stay open.", tip: "Check the water park’s opening dates before a spring or fall visit.", destination: "Golfland Sunsplash, 155 W Hampton Ave, Mesa, AZ" },
        fromCity('apache-junction', "Goldfield Ghost Town", "Apache Junction", "A reconstructed 1890s gold camp below the Superstition Mountains, with a narrow-gauge train, a guided mine tour and wooden sidewalks. It pairs well with a short walk at Lost Dutchman State Park, just up the road."),
      ] },
      { heading: "On the way north", items: [
        { name: "Out of Africa Wildlife Park", place: "Camp Verde", detail: "Open vehicles take you among giraffes and zebras on a hillside in Camp Verde. The show everyone talks about has keepers playing with tigers in a swimming pool, so check the day’s schedule when you arrive.", tip: "It closed after flooding in July 2026 and has reopened.", destination: "Out of Africa Wildlife Park, 3505 W State Route 260, Camp Verde, AZ" },
        { name: "Bearizona", place: "Williams", detail: "You drive your own car through forest outside Williams, with the windows up, past bears, wolves and bison. A walking section has smaller animals. You may repeat the loop as often as you like on the same day.", destination: "Bearizona Wildlife Park, 1500 E Route 66, Williams, AZ" },
        { name: "Grand Canyon Railway", place: "Williams", detail: "The train leaves Williams in the morning, takes a little over two hours to reach the South Rim and returns in the afternoon. In the holiday season the same depot runs the Polar Express after dark.", tip: "The Polar Express runs through January 3, 2027.", destination: "Grand Canyon Railway & Hotel, Williams, AZ" },
        { name: "Lowell Observatory", place: "Flagstaff", detail: "Percival Lowell founded this observatory in 1894 on a hill above Flagstaff, partly to study what he believed were canals on Mars. He was mistaken about those, but the telescope he installed in 1896 still stands, and in 1930 a young assistant named Clyde Tombaugh discovered Pluto here by comparing photographic plates.", tip: "Closed some weekdays, and which ones depends on the season.", destination: "Lowell Observatory, 1400 W Mars Hill Rd, Flagstaff, AZ" },
      ] },
      { heading: "On the way south", items: [
        { name: "Rooster Cogburn Ostrich Ranch", place: "Picacho", detail: "Just off Interstate 10 between Phoenix and Tucson, this is a working ranch where visitors feed ostriches, deer, goats and lorikeets. The ostriches are enthusiastic, so hold on to the cup.", tip: "Hours change with the season. Call before you make it the plan.", destination: "Rooster Cogburn Ostrich Ranch, Picacho, AZ" },
        { name: "Kartchner Caverns", place: "Benson", detail: "Two cavers, Gary Tenen and Randy Tufts, squeezed through a crack in a sinkhole in 1974 and found an untouched limestone cave. They kept the secret for years, telling first the Kartchner family who owned the land and eventually the state. The caverns did not open to the public until 1999, after airlocks had been installed to protect the humidity inside.", tip: "The Big Room is open from October to April and does not take children 6 and under. Reserve either tour.", destination: "Kartchner Caverns State Park, 2980 AZ-90, Benson, AZ" },
        { name: "Pima Air and Space Museum", place: "Tucson", detail: "Hundreds of aircraft fill the hangars and the surrounding desert, among them a B-52 large enough to stand under. A tram covers the outdoor collection for anyone who does not want to walk it.", tip: "Last entry is at 3, or 1:30 from June through September.", destination: "Pima Air & Space Museum, 6000 E Valencia Rd, Tucson, AZ" },
      ] },
    ],
    relatedCategories: ["day-trips", "outdoor-adventures", "tours"],
    faqItems: [
      { question: "What can we do inside when it is 110 degrees?", answer: "In Phoenix, go to the Arizona Science Center or the Musical Instrument Museum. Mesa has the Arizona Museum of Natural History, and Arizona Mills in Tempe has LEGOLAND Discovery Center and SEA LIFE. Near Tucson, Colossal Cave stays around 70 degrees all year." },
      { question: "Is Rawhide Western Town still open?", answer: "Only for events. It no longer keeps regular daily hours, although the Chandler ostrich festival moved there in 2026. For an old western town on an ordinary day, go to Goldfield in Apache Junction." },
      { question: "Can you still take the bus tour of the airplane boneyard in Tucson?", answer: "No. The Air Force has ended the public tours permanently. The Pima Air and Space Museum nearby is open every day and runs a tram through its own outdoor collection." },
    ],
  },
  {
    slug: "nightlife",
    name: "Nightlife and Music",
    title: "Nightlife and Live Music in Arizona",
    tagline: "Jazz rooms, concert halls and saloons with a century of stories behind them",
    metaDescription: "Live music rooms, saloons and bars across Arizona, from downtown Phoenix and Old Town Scottsdale to Tucson, Prescott and Flagstaff.",
    heroImage: photoSrc('tempelake'),
    answer: "For live music, head to downtown Phoenix or to Congress Street in Tucson. Scottsdale and Cave Creek have the country bands and dance floors, and Prescott’s Whiskey Row has the history. Bars across the state stop serving at 2 a.m.",
    intro: [
      "Rooftop bars and cocktail lounges change names here faster than any guide can keep up with, so this page concentrates on places with a stage, a story or both. Most have been open for years, and several have outlasted everything else on their block.",
      "If you plan to spend a weekend evening in Old Town Scottsdale, leave the car behind. The bars are within a short walk of one another, parking is scarce, and Arizona’s drunk driving laws are among the strictest in the country.",
    ],
    groups: [
      { heading: "Downtown Phoenix", items: [
        { name: "Crescent Ballroom", place: "Phoenix", detail: "Touring bands play the back room, while the lounge in front serves tacos and burritos to people who may have no idea who is on stage. It is one of the easiest places downtown to turn up without a plan.", destination: "Crescent Ballroom, 308 N 2nd Ave, Phoenix, AZ" },
        { name: "Valley Bar", place: "Phoenix", detail: "The entrance is in an alley and the bar is in a basement, with a small music room attached. It has the same owners as Crescent Ballroom, and their calendars are worth reading side by side.", destination: "Valley Bar, 130 N Central Ave, Phoenix, AZ" },
        { name: "The Nash", place: "Roosevelt Row, Phoenix", detail: "The club is named for Lewis Nash, a jazz drummer who grew up in Phoenix and went on to record with many of the music’s leading players. It opened in 2012 on Roosevelt Row, and from the start its purpose has been to teach as well as to present concerts. An education center has since been added next door.", destination: "The Nash, 110 E Roosevelt St, Phoenix, AZ" },
        { name: "Bitter & Twisted", place: "Phoenix", detail: "Serious cocktails are served on the ground floor of the 1920s Luhrs Building. The menu is long and inventive, and the bartenders are good at steering you through it if you tell them what you usually drink.", tip: "Usually closed early in the week.", destination: "Bitter & Twisted Cocktail Parlour, 1 W Jefferson St, Phoenix, AZ" },
        { name: "Celebrity Theatre", place: "East Phoenix", detail: "The round stage turns slowly while the band plays, and no seat is more than 70 feet from it. The hall suits comedians and veteran touring acts especially well.", destination: "Celebrity Theatre, 440 N 32nd St, Phoenix, AZ" },
      ] },
      { heading: "Scottsdale, Tempe and Cave Creek", items: [
        { name: "Rusty Spur Saloon", place: "Old Town Scottsdale", detail: "The building went up in 1921 as a bank. The bank did not survive the Depression, but its vault did, and when the premises became a saloon in the 1950s the vault turned out to be a good place to keep the liquor. It is still used for that today.", tip: "You must be 21 to go in.", destination: "Rusty Spur Saloon, 7245 E Main St, Scottsdale, AZ" },
        { name: "Handlebar J", place: "Scottsdale", detail: "The Herndon Brothers have been the house band here for decades, and the dance floor is full of people who know what they are doing. Beginners are welcome, and the bar gives free lessons some evenings, so call and ask which.", tip: "Live country music Thursday through Saturday.", destination: "Handlebar J, 7116 E Becker Ln, Scottsdale, AZ" },
        { name: "Marquee Theatre", place: "Tempe", detail: "This standing-room hall near Tempe Town Lake books rock, hip-hop and electronic acts on their way through the Southwest. Most of the room is general admission, with a small number of seats on the balcony.", destination: "Marquee Theatre, 730 N Mill Ave, Tempe, AZ" },
        fromCity('cave-creek', "Harold’s Cave Creek Corral", "Cave Creek", "Harold’s opened in 1935 to serve the crews building Bartlett Dam and has been the center of Cave Creek’s social life ever since. Come for a steak and stay for the band and the dancing."),
      ] },
      { heading: "Tucson, Prescott and Flagstaff", items: [
        { name: "Club Congress and the Rialto", place: "Downtown Tucson", detail: "The club occupies the ground floor of a 1919 hotel, and the theater across the street is about the same age. Between them there is live music downtown on most nights of the year.", destination: "Hotel Congress, 311 E Congress St, Tucson, AZ" },
        { name: "The Palace", place: "Whiskey Row, Prescott", detail: "Prescott’s Whiskey Row burned on the night of July 14, 1900. According to the story told ever since, customers of the Palace carried its carved wooden bar out of the building and across the street to the courthouse plaza, where it survived. The saloon was rebuilt, the bar was put back, and it is still in use.", destination: "The Palace Restaurant and Saloon, 120 S Montezuma St, Prescott, AZ" },
        { name: "Orpheum Theater", place: "Flagstaff", detail: "Once a movie house, this downtown hall is now the main place in Flagstaff to see a touring band. The room is small enough that there are no bad places to stand.", destination: "Orpheum Theater, 15 W Aspen Ave, Flagstaff, AZ" },
      ] },
    ],
    relatedCategories: ["sports", "arts-and-culture", "shopping"],
    faqItems: [
      { question: "Where do the big concerts play?", answer: "The largest shows go to Mortgage Matchup Center in downtown Phoenix, Desert Diamond Arena and State Farm Stadium in Glendale, and Talking Stick Resort Amphitheatre in west Phoenix, which was called Ak-Chin Pavilion until 2023." },
      { question: "What happened to Lustre, the rooftop bar?", answer: "It closed. The Hotel Palomar in downtown Phoenix renovated the space and reopened it under a new name, Eden. Call the hotel for current hours." },
      { question: "Is there a comedy club?", answer: "Stand Up Live, at 50 West Jefferson Street downtown, books national names. Rick Bronson’s House of Comedy is at High Street in north Phoenix." },
    ],
  },
  {
    slug: "sports",
    name: "Sports",
    title: "Sports in Arizona",
    tagline: "Ten spring training ballparks, the professional teams and two historic rodeos",
    metaDescription: "All ten Cactus League ballparks and who plays where, 2027 dates for the Phoenix Open, NASCAR and the rodeos, and the pro teams in Phoenix.",
    heroImage: photoSrc('springtraining'),
    answer: "Spring training opens on February 19, 2027, with fifteen teams in ten ballparks around Phoenix, all within about an hour of one another. The Suns, Mercury, Diamondbacks and Cardinals play here as well. The Coyotes left for Utah in 2024.",
    intro: [
      "March is the busiest month of the year for sports here. You can watch a ballgame in the afternoon and the Suns at night, and in the middle of the month NASCAR comes to Avondale. Hotels price their rooms accordingly, so book as early as you can.",
      "For spring training, consider the outfield lawn in place of a seat behind home plate. It costs less, there is room to spread a blanket, and children can move around. Arrive about an hour before the first pitch, when players are most likely to sign autographs along the rail.",
    ],
    groups: [
      { heading: "Spring training, ballpark by ballpark", items: [
        { name: "Salt River Fields", place: "Near Scottsdale", detail: "The Diamondbacks and Rockies share this complex on Salt River Pima-Maricopa land beside Scottsdale. Shade, wide concourses and mountain views make it one of the most comfortable parks in the league.", destination: "Salt River Fields at Talking Stick, 7555 N Pima Rd, Scottsdale, AZ" },
        { name: "Scottsdale Stadium", place: "Old Town Scottsdale", detail: "The Giants train in the middle of Old Town, so you can leave the car at your hotel, walk to the game and have your choice of restaurants afterward.", destination: "Scottsdale Stadium, 7408 E Osborn Rd, Scottsdale, AZ" },
        { name: "Sloan Park", place: "Mesa", detail: "The Cubs have one of the largest followings in the Cactus League, and on a sunny weekend in March their ballpark in west Mesa feels like a piece of Chicago with better weather. It holds about 15,000 people, including a broad grass berm beyond the outfield fence.", tip: "First home game is listed for February 20, 2027.", destination: "Sloan Park, 2330 W Rio Salado Pkwy, Mesa, AZ" },
        { name: "Hohokam Stadium", place: "Mesa", detail: "The Athletics play in this quieter Mesa park, where tickets are often easier to find than at Sloan Park a few miles away. The sight lines are good from almost every seat.", tip: "They host the Cubs on February 19, 2027.", destination: "Hohokam Stadium, 1235 N Center St, Mesa, AZ" },
        { name: "Tempe Diablo Stadium", place: "Tempe", detail: "The Angels’ home is one of the smaller and older parks, set against a rocky butte beside the freeway. It has the informal feeling that spring training had before the big complexes were built.", tip: "The city plans to start rebuilding it after the 2027 season, so this is the year to see it as it was.", destination: "Tempe Diablo Stadium, 2200 W Alameda Dr, Tempe, AZ" },
        { name: "Camelback Ranch", place: "West Phoenix", detail: "The Dodgers and White Sox share a large, landscaped complex in west Phoenix, with paths and water between the practice fields. Dodgers games draw very large crowds, so allow extra time to park.", destination: "Camelback Ranch, 10710 W Camelback Rd, Phoenix, AZ" },
        { name: "American Family Fields of Phoenix", place: "Maryvale, Phoenix", detail: "The Brewers have trained in Maryvale since the 1990s, and the park was thoroughly rebuilt in 2019. It is compact and friendly, with plenty of Wisconsin accents in the stands.", tip: "They open against the Angels on February 19, 2027.", destination: "American Family Fields of Phoenix, 3805 N 53rd Ave, Phoenix, AZ" },
        fromCity('peoria', "Spring training at Peoria Sports Complex", "Peoria", "The Padres and Mariners share this park in the northwest Valley. It is small enough that you can hear the players talking, and there are restaurants within walking distance."),
        fromCity('surprise', "Spring training at Surprise Stadium", "Surprise", "The Royals and Rangers share a park with a relaxed atmosphere on the far northwest side. The practice fields are close by and easy to visit in the morning."),
        fromCity('goodyear', "Spring training at Goodyear Ballpark", "Goodyear", "The Cleveland Guardians and Cincinnati Reds play here from late February into March, which gives the park a pleasantly Ohioan crowd. It is an easy drive from Interstate 10."),
      ] },
      { heading: "The home teams", items: [
        { name: "Diamondbacks at Chase Field", place: "Downtown Phoenix", detail: "When Chase Field opened in 1998 it was the first ballpark in the country to combine a retractable roof with natural grass. The grass proved hard to keep alive and was replaced with an artificial surface in 2019, but the roof and the air conditioning remain the reason that summer baseball is possible in Phoenix.", tip: "The 2027 home opener is April 2 against the Marlins.", destination: "Chase Field, 401 E Jefferson St, Phoenix, AZ" },
        { name: "Suns and Mercury", place: "Downtown Phoenix", detail: "Both teams play at Mortgage Matchup Center, the downtown arena formerly named Footprint Center. The Suns’ season runs from fall to spring and the Mercury’s from spring to fall, so there is basketball for most of the year.", tip: "The Mercury’s 2027 home opener is listed for May 9.", destination: "Mortgage Matchup Center, 201 E Jefferson St, Phoenix, AZ" },
        fromCity('glendale', "Westgate and State Farm Stadium", "Glendale", "The Cardinals’ stadium has a natural grass field that rolls outdoors on rails to get its sunlight. Westgate, the entertainment district beside it, has restaurants and bars within a short walk of the gates."),
        { name: "Phoenix Rising FC", place: "Phoenix", detail: "Second-division soccer is played here in a stadium built for the purpose, with a loud supporters’ section behind one goal and jets passing low on their way to Sky Harbor.", destination: "Phoenix Rising Stadium, 3801 E Washington St, Phoenix, AZ" },
        { name: "Hockey", place: "Tempe and Tucson", detail: "With the Coyotes gone, the best hockey near Phoenix is Arizona State’s college team at Mullett Arena in Tempe. In Tucson, the minor league Roadrunners play downtown at Tucson Arena.", destination: "Mullett Arena, 411 S Packard Dr, Tempe, AZ" },
      ] },
      { heading: "Big weeks in 2027", items: [
        { name: "Barrett-Jackson", place: "WestWorld, Scottsdale", detail: "For nine days in January, collector cars cross the auction block at WestWorld while thousands of people come simply to look. An ordinary ticket admits spectators, and only bidders need to register.", tip: "January 23 to 31, 2027.", destination: "WestWorld of Scottsdale, 16601 N Pima Rd, Scottsdale, AZ" },
        { name: "WM Phoenix Open", place: "TPC Scottsdale", detail: "Grandstands completely surround the par 3 16th, where the crowd cheers a good shot and boos a poor one. If you would rather watch golf in peace, follow a group on the front nine.", tip: "February 8 to 14, 2027, with the tournament rounds Thursday to Sunday.", destination: "TPC Scottsdale, 17020 N Hayden Rd, Scottsdale, AZ" },
        { name: "Tucson Rodeo", place: "Tucson", detail: "La Fiesta de los Vaqueros has been held since 1925, and local schools close for rodeo days. The parade that opens it, with riders, wagons and marching bands, has no motor vehicles in it.", tip: "Listed for February 20 to 28, 2027. Confirm with the rodeo.", destination: "4823 S 6th Ave, Tucson, AZ 85714" },
        fromCity('avondale', "Phoenix Raceway", "Avondale", "Racing began at this one-mile oval in 1964, and its odd shape still sets it apart: a bend in the backstretch gives drivers room to fan out and cut the corner on restarts. Behind the track rises a rocky desert hillside where fans have long gathered to look down over the whole circuit."),
        { name: "Prescott Frontier Days", place: "Prescott", detail: "Held every year since 1888 and billed as the World’s Oldest Rodeo, it falls over the Fourth of July holiday. Prescott is a mile above sea level, so the evenings are pleasant even at midsummer.", tip: "Listed for June 28 to July 4, 2027.", destination: "Prescott Frontier Days, Prescott, AZ" },
      ] },
    ],
    relatedCategories: ["golf", "nightlife", "family-fun"],
    faqItems: [
      { question: "Is Ironman Arizona still held in Tempe?", answer: "No. The November 2025 race was the last one in Tempe. Organizers said they were looking for another location in Arizona, and we had not seen one confirmed as of December 2026." },
      { question: "Is there an NHL team in Phoenix?", answer: "No. The Coyotes moved to Salt Lake City in 2024. A local group hopes to bring the league back, but nothing has been settled." },
      { question: "Is there baseball in the fall?", answer: "Yes. The Arizona Fall League sends top prospects to six teams that play in the spring training ballparks from early October to mid-November. Crowds are small, and you can sit almost anywhere." },
    ],
  },
  {
    slug: "spa-and-wellness",
    name: "Spas and Hot Springs",
    title: "Spas and Hot Springs in Arizona",
    tagline: "Where to book a day by the pool, and two retreats worth staying the night for",
    metaDescription: "Arizona resort spas you can visit for the day, the ones reserved for overnight guests, and what to know about the state’s hot springs.",
    heroImage: photoSrc('biltmore'),
    answer: "Most resort spas in Phoenix and Scottsdale welcome visitors who are not staying at the hotel, and a treatment usually includes use of the pools and steam rooms. Castle Hot Springs and Mii amo are the exceptions, open only to overnight guests.",
    intro: [
      "The best value is on a summer weekday, when resorts lower their rates and an indoor afternoon is exactly what the weather calls for. Ask about the service charge before you book, since many spas add around 20 percent to the listed price.",
      "Almost every spa on this page is for adults. Most set the minimum age at 18, and some day passes require guests to be 21. Arriving an hour before your appointment is expected, and it gives you time to use the facilities you have already paid for.",
    ],
    groups: [
      { heading: "Open to day guests", items: [
        { name: "Joya Spa", place: "Omni Montelucia, Paradise Valley", detail: "The rooftop pool faces directly toward Camelback Mountain, which may be the best argument for coming. Day passes are sold without a treatment, an arrangement that few other resorts in the Valley offer.", tip: "Day passes are for ages 21 and up.", destination: "Joya Spa, 4949 E Lincoln Dr, Scottsdale, AZ" },
        { name: "Well & Being", place: "Fairmont Scottsdale Princess", detail: "At 44,000 square feet this is one of the larger spas in Scottsdale, with a waterfall to stand beneath, a cold plunge and a rooftop pool. It is easy to fill half a day here around a single appointment.", tip: "Ages 18 and up.", destination: "Fairmont Scottsdale Princess, 7575 E Princess Dr, Scottsdale, AZ" },
        { name: "Alvadora Spa", place: "Royal Palms, Phoenix", detail: "Royal Palms began as a private winter house. Delos Cooke, a New York financier, had it built at the foot of Camelback Mountain in the 1920s in the Spanish colonial style, and it became a hotel in 1948. The grounds still feel like those of a large house, with fountains, citrus trees and courtyards.", tip: "Ages 18 and up.", destination: "Royal Palms Resort and Spa, 5200 E Camelback Rd, Phoenix, AZ" },
        { name: "Aji Spa", place: "Wild Horse Pass, south of Phoenix", detail: "Set on Gila River Indian Community land south of Phoenix, Aji bases several treatments on Akimel O’odham and Pee Posh traditions. Ask about the Ho’ishp, a body treatment made with prickly pear.", tip: "By appointment. Ages 18 and up.", destination: "Aji Spa, 5594 W Wild Horse Pass Blvd, Chandler, AZ" },
        { name: "CIVANA", place: "Carefree", detail: "This wellness resort in Carefree organizes the day around classes as well as treatments. A day pass combines a spa service with use of the fitness center, in one of the quietest corners of the Valley.", tip: "Ages 21 and up. Passes are not sold all year, so call.", destination: "CIVANA Wellness Resort, 37220 N Mule Train Rd, Carefree, AZ" },
        { name: "Miraval Arizona", place: "North of Tucson", detail: "Guests normally stay for several days, but Miraval also sells a day package that runs from 8:30 to 5. It is a practical way to find out whether the longer version would suit you.", tip: "Ages 18 and up. Book treatments four to six weeks ahead.", destination: "Miraval Arizona, 5000 E Via Estancia Miraval, Tucson, AZ" },
      ] },
      { heading: "Overnight guests only", items: [
        { name: "Castle Hot Springs", place: "North of Lake Pleasant", detail: "One of Arizona’s earliest resorts opened in 1896 around a set of hot springs in the Bradshaw Mountains, and wealthy families came for the winter by train and stagecoach. During the Second World War it served recovering servicemen, among them a young John F. Kennedy. A fire in 1976 closed it, and it stood empty for some forty years.", tip: "No day visits. You need a room.", destination: "Castle Hot Springs, Morristown, AZ" },
        { name: "Mii amo", place: "Boynton Canyon, Sedona", detail: "Stays here last three nights or more and include treatments and meals. The setting, beneath the red walls of Boynton Canyon, is as much a part of the program as anything on the schedule.", tip: "Guests at Enchantment Resort next door can book treatments when there is room.", destination: "Mii amo, 525 Boynton Canyon Rd, Sedona, AZ" },
      ] },
    ],
    relatedCategories: ["golf", "shopping", "day-trips"],
    faqItems: [
      { question: "Are there natural hot springs I can use for free?", answer: "Kaiser Hot Springs, on federal land in Mohave County, is a small rock pool reached on foot. There is no fee, no drinking water and no help nearby. Go only in the cooler months, because the canyon is dangerous in summer heat." },
      { question: "What is a Sedona vortex?", answer: "It is a place where some visitors say they feel a strong natural energy. The four usually named are Bell Rock, Cathedral Rock, Airport Mesa and Boynton Canyon. There is no scientific measurement behind the idea, but all four have superb views and are worth visiting for those alone." },
      { question: "Is there a dress code?", answer: "Bring a swimsuit for the shared pools. The spa will provide a robe, sandals and a locker, though it is wise to leave jewelry at home." },
    ],
  },
  {
    slug: "shopping",
    name: "Shopping",
    title: "Shopping in Arizona",
    tagline: "Native art, old mining towns and the best of the Valley’s malls and markets",
    metaDescription: "Where to buy authentic Native American art in Arizona, small towns full of galleries, farmers markets, and the main malls and outlets.",
    heroImage: photoSrc('sedona'),
    answer: "For something that belongs to Arizona, buy Native art from the artist, a museum shop or an established trading post. Tubac, Bisbee and Tlaquepaque in Sedona are best for galleries, and Scottsdale Fashion Square covers nearly everything else.",
    intro: [
      "When you buy Native jewelry, pottery or weaving, ask who made it and which tribe the artist belongs to. A reputable seller will know and will write both on the receipt. Federal law forbids passing off other work as Native made, but it still happens.",
      "The small towns below are best explored on foot and without a schedule. Shops keep their own hours, and some close early in the week, so aim for Thursday to Sunday if you are making a special trip.",
    ],
    groups: [
      { heading: "Native art, bought right", items: [
        { name: "Heard Museum Shop", place: "Phoenix", detail: "If you intend to buy a single piece of Native art, this is a good place to do it, and if you do not, it is still the best place to learn what to look for. Most of the stock comes directly from the artists: Navajo weavings, Hopi overlay silver, Zuni inlay, Pueblo pottery. The staff can tell you who made an object and how.", destination: "Heard Museum, 2301 N Central Ave, Phoenix, AZ" },
        { name: "Heard Museum Guild Indian Fair and Market", place: "Phoenix", detail: "For two days each March, hundreds of Native artists show and sell their own work on the museum grounds. You can ask how a piece was made and hear the answer from the person who made it.", tip: "March 6 and 7, 2027.", destination: "Heard Museum, 2301 N Central Ave, Phoenix, AZ" },
        { name: "Hubbell Trading Post", place: "Ganado, Navajo Nation", detail: "John Lorenzo Hubbell began trading here in the 1870s, and the store has never stopped. Navajo rugs hang in a back room behind the creaking wooden floor of the bullpen, and the National Park Service now cares for the site.", tip: "Free to enter. The Navajo Nation keeps daylight saving time, so in summer it is an hour ahead of Phoenix.", destination: "Hubbell Trading Post National Historic Site, Ganado, AZ" },
        { name: "Cameron Trading Post", place: "North of Flagstaff", detail: "Built in 1916 beside the bridge over the Little Colorado River, it is part general store, part hotel. Walk past the souvenirs to the gallery in the separate stone building, where the serious work is kept.", tip: "A good lunch stop between Flagstaff and the Grand Canyon’s east entrance. Order the Navajo taco.", destination: "Cameron Trading Post, Cameron, AZ" },
      ] },
      { heading: "Towns made for walking", items: [
        { name: "Tlaquepaque", place: "Sedona", detail: "More than 45 shops and galleries surround a series of courtyards modeled on a Mexican village. It was built in the 1970s around mature sycamores that were left standing, and their shade makes it a good midday stop.", destination: "Tlaquepaque Arts & Shopping Village, 336 AZ-179, Sedona, AZ" },
        { name: "Tubac", place: "South of Tucson", detail: "A Spanish garrison was posted here in 1752, and the town later reinvented itself as an art colony. Most of its shops and galleries can be seen comfortably in an afternoon, with lunch in between.", destination: "Tubac, AZ 85646" },
        { name: "Main Street, Bisbee", place: "Bisbee", detail: "Copper made Bisbee rich, and its merchants built accordingly, in brick and stone along a street that bends with the canyon. When the mines closed in the 1970s, artists moved into the empty buildings, and about a dozen galleries now occupy what used to be banks, outfitters and dry goods stores.", tip: "Wear good shoes. The side streets are staircases.", destination: "Main Street, Bisbee, AZ 85603" },
      ] },
      { heading: "Around the Valley", items: [
        { name: "Old Town Scottsdale Farmers Market", place: "Scottsdale", detail: "On Saturday mornings growers, bakers and cooks set up beneath white tents, and half of Scottsdale seems to come by with a dog. Go early for the best produce and the easiest parking.", tip: "It moved in October 2026. Look for it in the City Hall parking lot, a few blocks from the old spot.", destination: "Scottsdale City Hall, 3939 N Drinkwater Blvd, Scottsdale, AZ" },
        { name: "Scottsdale Fashion Square", place: "Scottsdale", detail: "More than 200 stores and restaurants stretch along both sides of Camelback Road, from department stores to most of the luxury names with a presence in the state. In August even people who dislike malls end up here, because it is cool and you can walk a good distance without going outside.", destination: "Scottsdale Fashion Square, 7014 E Camelback Rd, Scottsdale, AZ" },
        { name: "Biltmore Fashion Park", place: "Phoenix", detail: "This open-air center on Camelback Road is arranged around a central lawn, with shaded walkways and several good restaurants. New owners have been adding stores through 2026.", destination: "Biltmore Fashion Park, 2502 E Camelback Rd, Phoenix, AZ" },
        { name: "Merchant Square", place: "Chandler", detail: "More than 250 antique dealers share one air-conditioned building in Chandler. Furniture, records, toys and turquoise turn up side by side, so allow more time than you think you will need.", tip: "Listed as closed on Thursdays.", destination: "Merchant Square Antique Marketplace, 1509 N Arizona Ave, Chandler, AZ" },
        { name: "Mesa Market Place Swap Meet", place: "East Mesa", detail: "Long rows of covered stalls sell everything from tools to tamales on the east side of Mesa. Live music and food stands make it as much an outing as a shopping trip.", tip: "Friday to Sunday in the cooler months. Check the season dates.", destination: "Mesa Market Place Swap Meet, 10550 E Baseline Rd, Mesa, AZ" },
        { name: "Tanger Outlets", place: "Glendale", detail: "Brand-name outlets sit across the freeway from State Farm Stadium in Glendale. It is a convenient stop before a game or concert, though traffic is heavy on event days.", destination: "Tanger Outlets Phoenix, 6800 N 95th Ave, Glendale, AZ" },
      ] },
    ],
    relatedCategories: ["arts-and-culture", "day-trips", "spa-and-wellness"],
    faqItems: [
      { question: "How do I know Native jewelry is real?", answer: "Ask for the artist’s name and tribe in writing. Buy from the artist, from a museum shop such as the Heard’s, or from a long-established trading post, and be cautious of stores that always seem to be having a half-price sale." },
      { question: "Is the Scottsdale farmers market still by the parking garage?", answer: "No. After more than ten years at First Street and Brown Avenue, it moved on October 3, 2026 to the City Hall parking lot at 75th Street." },
      { question: "Can I buy prickly pear candy to take home?", answer: "Yes, almost anywhere that sells souvenirs. For something made locally, Cerreta Candy Company in Glendale offers weekday tours where you can watch chocolate being made." },
    ],
  },
  {
    slug: "day-trips",
    name: "Day Trips and Drives",
    title: "Arizona Day Trips and Drives",
    tagline: "How far you can go in a day from Phoenix, and which places deserve a night",
    metaDescription: "Day trips from Phoenix and longer Arizona drives, with real drive times, current entry fees and what is closed.",
    heroImage: photoSrc('monumentvalley'),
    answer: "Sedona, Jerome, Prescott and Montezuma Castle are all comfortable day trips from Phoenix. The Grand Canyon is possible in a day, though you will spend about seven hours of it driving. Page, Monument Valley and Bisbee deserve a night.",
    intro: [
      "The driving times below are from central Phoenix without traffic. Interstate 17 is slow going north on Friday afternoons and south on Sundays, when it can add an hour or more. Leaving before seven in the morning avoids most of it.",
      "Fill the tank before you leave the interstate, and download your map while you still have a signal, because there are long empty stretches north of Flagstaff. In winter, check road conditions as well as the forecast. A storm that brings rain to Phoenix often brings snow above 5,000 feet.",
    ],
    groups: [
      { heading: "There and back in a day", items: [
        { name: "Sedona", place: "About 2 hours", detail: "Leave the interstate at Highway 179 and drive in past Bell Rock and Courthouse Butte. This stretch is the Red Rock Scenic Byway, with regular pullouts and trails that begin beside the road.", tip: "Highway 89A through Oak Creek Canyon is cut by flood damage, and repairs run through much of 2027. To go on to Flagstaff, use Highway 179 and Interstate 17.", destination: "Bell Rock Pathway Trailhead, Sedona, AZ" },
        { name: "Montezuma Castle", place: "About 1 hour 30 minutes", detail: "The Sinagua people built this five-story dwelling into a limestone alcove about 900 years ago, high above the floodplain of Beaver Creek. Settlers who came across it in the nineteenth century credited the Aztec ruler Montezuma, who had no connection with the place, and the name has never been corrected.", tip: "$10 for adults, and it covers Tuzigoot too. Cards only, no cash.", destination: "Montezuma Castle National Monument, Camp Verde, AZ" },
        { name: "Jerome", place: "About 2 hours", detail: "About 15,000 people lived on this steep hillside in the 1920s, and fewer than 100 were left after the last mine closed in 1953. Artists and shopkeepers have since taken over. Look for the old jail, which slid more than 200 feet downhill.", tip: "The glass platform over the Audrey shaft was closed for restoration when we checked.", destination: "Jerome, AZ 86331" },
        { name: "Prescott", place: "About 1 hour 45 minutes", detail: "Victorian houses, a granite courthouse and a street of old saloons surround a shady square a mile above sea level. A few minutes from town, Watson Lake lies among rounded granite boulders and has an easy shoreline trail.", destination: "Yavapai County Courthouse Plaza, Prescott, AZ" },
        { name: "Boyce Thompson Arboretum", place: "About 1 hour", detail: "Founded in the 1920s, the arboretum gathers desert plants from around the world in a canyon beneath a volcanic cliff. Its trees turn color in late November, well after most of the country has finished.", tip: "It opens at 6 in the hot months and closes early.", destination: "Boyce Thompson Arboretum, 37615 E Arboretum Way, Superior, AZ" },
        { name: "Tonto Natural Bridge", place: "About 1 hour 45 minutes", detail: "A creek near Payson has built and then tunneled through a travertine arch 183 feet high. You can look down on it from the paved viewpoints or take one of the steep trails to stand underneath.", tip: "The lower trails close when the creek is high.", destination: "Tonto Natural Bridge State Park, Pine, AZ" },
        fromCity('apache-junction', "Tortilla Flat", "About 1 hour", "The Apache Trail winds through desert mountains to this tiny stagecoach stop, population six, where the saloon walls are papered with dollar bills. The drive is the main event, and the pie is a good excuse for it."),
        fromCity('coolidge', "Casa Grande Ruins National Monument", "About 1 hour", "The ancestral Sonoran Desert people built this four-story earthen Great House about 700 years ago, and its exact purpose remains uncertain. In 1892 it became the first archaeological site protected by the federal government."),
      ] },
      { heading: "North, with a night away", items: [
        { name: "Grand Canyon South Rim", place: "About 3 hours 30 minutes", detail: "If you have only one day, leave Phoenix by six and accept that you will see the canyon from the rim. Park once near the visitor center, walk a stretch of the paved Rim Trail and use the free shuttle buses, which reach overlooks that are closed to private cars for much of the year.", tip: "$35 per vehicle. Since 2026, visitors from outside the United States who are 16 or older also pay $100 each unless they have an annual pass.", destination: "Desert View Watchtower, Grand Canyon, AZ" },
        { name: "Wupatki and Sunset Crater", place: "About 2 hours 45 minutes", detail: "A single loop road connects a black volcanic cone with a red stone pueblo of about 100 rooms. The volcano erupted first, roughly 900 years ago, and people later farmed the land around it.", tip: "One pass covers both. The visitor centers are open from 9 to 5.", destination: "Wupatki National Monument, Flagstaff, AZ" },
        { name: "Horseshoe Bend", place: "Page, about 4 hours 30 minutes", detail: "The Colorado River doubles back on itself a thousand feet below the overlook. The walk is about a mile and a half round trip on a wide path with no shade, and the light is most even in the middle of the day.", tip: "Parking costs $10 a car, paid to the City of Page. National park passes are not accepted.", destination: "Horseshoe Bend, Page, AZ" },
        { name: "Antelope Canyon", place: "Page, Navajo Nation", detail: "Floodwater carved these narrow passages into sandstone walls that seem to ripple. The upper canyon is level and easy to walk, while the lower one involves ladders. Both can be visited only with a Navajo guide.", tip: "Tours sell out in spring and summer, so reserve well ahead.", destination: "Antelope Canyon, Page, AZ" },
        { name: "Monument Valley", place: "About 5 hours", detail: "A 17-mile dirt road loops among the buttes, rough in places but passable in most cars when dry. Navajo guides can take you beyond it, to arches and rock art that you cannot reach on your own.", tip: "Entry is $10 a person, plus $15 a vehicle for the loop. In winter the last cars go in by mid-afternoon.", destination: "Monument Valley Navajo Tribal Park Visitor Center" },
        { name: "Petrified Forest", place: "About 3 hours 30 minutes", detail: "Logs that turned to quartz more than 200 million years ago lie scattered across bare hills. One park road links them to the Painted Desert and to a preserved fragment of old Route 66.", tip: "$25 a vehicle. The gates are open from 8 to 5, so do not arrive late.", destination: "Petrified Forest National Park, AZ" },
        { name: "Canyon de Chelly", place: "Chinle, Navajo Nation", detail: "Navajo families still farm the floor of this canyon, beneath cliff dwellings left by earlier people. Two rim drives have overlooks. The White House Trail, 2.5 miles round trip, is the only route down without a guide.", tip: "Free to enter.", destination: "Canyon de Chelly National Monument Visitor Center, Chinle, AZ" },
      ] },
      { heading: "South, with a night away", items: [
        fromCity('vail', "Cactus Forest Loop Drive", "Tucson, about 2 hours", "The eastern half of Saguaro National Park lies at the foot of the Rincon Mountains, and an eight-mile paved loop passes through thousands of the cactus it is named for. The road is one way for most of its length and has frequent places to stop, so it suits cyclists as well as drivers."),
        { name: "Bisbee", place: "About 3 hours 30 minutes", detail: "Put on a hard hat and ride a small train into the Queen Mine, where the air stays cool all year. The visit takes about an hour and a quarter, leaving the afternoon for the town.", tip: "Bring a jacket and book ahead for weekends.", destination: "Copper Queen Mine Tours, Bisbee, AZ" },
        { name: "Tombstone", place: "About 3 hours", detail: "The gunfight is staged daily and nobody pretends otherwise. Once you have seen it, walk to the 1882 courthouse, now a state park, for a more careful account of what happened in 1881 and what the town was really like.", destination: "Tombstone Courthouse State Historic Park, Tombstone, AZ" },
      ] },
    ],
    relatedCategories: ["outdoor-adventures", "tours", "arts-and-culture"],
    faqItems: [
      { question: "Can I see the Grand Canyon in a day from Phoenix?", answer: "Yes. The drive is about three and a half hours each way, so if you leave by six you will have five or six hours on the rim. Stay the night if you can, because sunrise is the best hour there. The South Rim hotels reopened in November 2026 after water restrictions." },
      { question: "Can I drive from Sedona to Flagstaff through Oak Creek Canyon?", answer: "No. Floods in November 2026 destroyed part of Highway 89A, and three miles between Pine Flat Campground and the Oak Creek Vista overlook are closed, with repairs expected to take much of 2027. You can still drive up from Sedona as far as Slide Rock. To reach Flagstaff, take Highway 179 to Interstate 17." },
      { question: "Is the North Rim open?", answer: "It closes for the winter. The North Rim reopened on May 15, 2026 with limited services after the 2025 Dragon Bravo Fire, which destroyed the Grand Canyon Lodge, so there were no rooms on the rim. Check with the park for 2027." },
      { question: "Is the Apache Trail open all the way?", answer: "An ordinary car can reach Tortilla Flat and a little beyond. After that, the section over Fish Creek Hill is suitable only for high-clearance four-wheel-drive vehicles, and storms close it. Check az511.gov on the morning you go." },
      { question: "What time is it on the Navajo Nation?", answer: "From March to November it is one hour ahead of Phoenix, because the Navajo Nation observes daylight saving time and the rest of Arizona does not. Page, where most Antelope Canyon tours begin, keeps Phoenix time, so confirm which clock your tour uses." },
    ],
  },
  {
    slug: "tours",
    name: "Tours",
    title: "Arizona Tours Worth Booking",
    tagline: "Balloons, jeeps, rail journeys and a Cold War missile silo",
    metaDescription: "Guided tours in Arizona worth paying for: balloon flights, Sedona jeeps, the Verde Canyon train, wine country and night skies.",
    heroImage: photoSrc('cathedralstars'),
    answer: "Pay for a guide when the guide can take you somewhere you could not go alone. In Arizona that means a jeep on Broken Arrow, a balloon at sunrise, a raft below Glen Canyon Dam or a tour of a Cold War missile silo.",
    intro: [
      "Schedule anything that depends on the weather for the start of your trip. If wind cancels a balloon flight on Tuesday, there may still be room on Thursday, but only if you are still in town.",
      "Prices change with the season, so we have left most of them out. Book with the operator directly when you can. Resale sites often charge more for the same seat, and changes are harder to arrange through them.",
    ],
    groups: [
      { heading: "From Phoenix and Scottsdale", items: [
        { name: "A balloon at sunrise", place: "North Phoenix", detail: "You will be asked to meet in the dark. The crew unrolls the balloon on the desert floor, inflates it with the burner, and before you have quite taken in the scale of it you are climbing over the side of the basket. There is very little sensation of leaving the ground, only of the ground moving away.", tip: "Evening flights run only in the cooler months, about November to March.", destination: "Hot Air Expeditions, 702 W Deer Valley Rd, Phoenix, AZ" },
        { name: "Horseback at MacDonald’s Ranch", place: "North Scottsdale", detail: "This north Scottsdale ranch has been in business since 1956. Its guided rides cross gentle desert at an easy pace, which suits beginners and anyone who has not been on a horse for years.", tip: "Closed Tuesdays. Call for ride times.", destination: "MacDonald's Ranch, 26540 N Scottsdale Rd, Scottsdale, AZ" },
        { name: "The Desert Belle", place: "Saguaro Lake", detail: "A slow cruise on Saguaro Lake runs between canyon walls that you cannot see from the road. Bighorn sheep and bald eagles both live here, and the captains know where to look for them.", tip: "The Dolly Steamboat on Canyon Lake is not running while that lake is closed for dam work, through February 2027. This one is on a different lake.", destination: "Desert Belle Cruises, Saguaro Lake, Mesa, AZ" },
        fromCity('queen-creek', "Queen Creek Olive Mill", "Queen Creek", "A 45-minute tour explains how olives become oil and how to tell a good one from a bad one. Afterward there is a tasting, and lunch at tables set beneath the trees."),
        fromCity('eloy', "Skydive Arizona", "Eloy", "Eloy, halfway between Phoenix and Tucson, has one of the busiest drop zones in the world. Beginners can take a tandem jump, and anyone may come to watch the experienced teams train."),
      ] },
      { heading: "Sedona and the north", items: [
        { name: "Broken Arrow by Pink Jeep", place: "Sedona", detail: "The trail shares its name with the 1950 western filmed in the area. It crosses open sandstone to Submarine Rock and the overlook at Chicken Point, then comes down a series of ledges known as the Devil’s Staircase. From the passenger seat the descent looks impossible, right up to the moment it is over.", tip: "Bad backs should pick a gentler route.", destination: "Pink Jeep Tours, 204 N State Route 89A, Sedona, AZ" },
        { name: "Verde Canyon Railroad", place: "Clarkdale", detail: "The four-hour round trip from Clarkdale follows the Verde River into a canyon that has no road. Every ticket includes access to the open-air viewing cars, which is where you will want to spend most of the ride.", tip: "Cottonwoods usually turn in late October and early November.", destination: "Verde Canyon Railroad, 300 N Broadway, Clarkdale, AZ" },
        { name: "Wine tasting in Old Town Cottonwood", place: "Verde Valley", detail: "Several tasting rooms sit within a few blocks of one another on Cottonwood’s old main street, nearly all pouring wine made in Arizona. Park once, walk, and have dinner before you drive back.", destination: "Old Town Cottonwood, N Main St, Cottonwood, AZ" },
        { name: "The Horseshoe Bend float", place: "Page", detail: "A motorized raft carries you down a calm stretch of the Colorado, below Glen Canyon Dam, past the bend that everyone else photographs from above. There are no rapids, and trips usually pause at a beach where ancient carvings mark the canyon wall.", tip: "Runs from March to early November. Ages 4 and up.", destination: "Wilderness River Adventures, 199 Kaibab Rd, Page, AZ" },
        { name: "The Grand Canyon by helicopter", place: "Tusayan", detail: "Flights of about 25 minutes leave from the airport at Tusayan, outside the South Rim entrance. They cross the canyon and return without landing, and the moment when the forest gives way to the rim is worth the fare.", destination: "Grand Canyon National Park Airport, Tusayan, AZ" },
      ] },
      { heading: "Tucson and the south", items: [
        { name: "Kitt Peak at night", place: "Southwest of Tucson", detail: "The evening begins with sunset from a mountaintop observatory on Tohono O’odham land, far from city lights. A guide then shows you the night sky, first with the naked eye and then through a telescope.", tip: "Dress for winter. It is close to 7,000 feet.", destination: "Kitt Peak Visitor Center, AZ" },
        fromCity('sahuarita', "Titan Missile Museum", "South of Tucson", "From the 1960s to the 1980s, 54 Titan II missiles stood ready in underground silos in three states, 18 of them around Tucson. When the program ended, the others were dismantled. This one was preserved, with an unarmed missile still standing in its launch duct, and it is the only place where the public can see the complete installation."),
        fromCity('catalina', "Biosphere 2", "Oracle", "Eight people were sealed inside this glass complex from 1991 to 1993, growing their own food. It is now a University of Arizona research site, and the tour passes through its rainforest and beside its indoor ocean."),
        fromCity('vail', "Colossal Cave Mountain Park", "Vail", "The classic tour descends about six stories into a dry limestone cave that holds near 70 degrees all year. Much of the stonework underground was built by the Civilian Conservation Corps in the 1930s."),
        { name: "Sonoita and Elgin wineries", place: "Southeast of Tucson", detail: "Southeast of Tucson the desert gives way to high grassland dotted with oaks, and this is where Arizona’s modern wine industry took hold. Tasting rooms are spread along quiet country roads.", tip: "Go Friday to Sunday, when most are pouring, and bring a driver.", destination: "Sonoita Vineyards, 290 Elgin Canelo Rd, Elgin, AZ" },
      ] },
    ],
    relatedCategories: ["day-trips", "outdoor-adventures", "family-fun"],
    faqItems: [
      { question: "What happens if my balloon flight is canceled?", answer: "Wind cancels flights regularly, often at the last minute. Before you pay, ask whether the company will refund your money or only offer another date, which matters if your visit is short." },
      { question: "When does Salt River tubing start?", answer: "In 2026 it opened on April 25 and ran through the end of September. The company had not posted dates for 2027 when we checked in December, and the schedule depends on how much water is released from the dams." },
      { question: "Are there age or weight limits?", answer: "Often. Rainbow Ryders does not fly children under five or anyone who is pregnant, and helicopter, horseback and skydiving companies all set weight limits. Mention any concern when you book, since it may be too late when you arrive." },
    ],
  },
];

export const MAIN_PAGE_FAQS: { question: string; answer: string }[] = [
  { question: "What should I do with one day in Phoenix?", answer: "Spend the early morning at the Desert Botanical Garden or on one of the easier trails in Papago Park beside it. Move indoors for the middle of the day, to the Heard Museum if you are staying central or the Musical Instrument Museum if you are in north Phoenix or Scottsdale. Before sunset, drive up South Mountain to Dobbins Lookout, where you can see most of the Valley and watch the city lights come on." },
  { question: "How many days do you need to see Arizona?", answer: "Three days are enough for Phoenix, Scottsdale and a day in Sedona. Five let you add a night at the Grand Canyon, which is far better than trying to see it in a single day from Phoenix. With a full week you can also include either Tucson or the Page area. Trying to fit both into the same week means spending much of it in the car." },
  { question: "Is Arizona worth visiting in the summer?", answer: "Yes, if you plan around the heat. Resort rates in Phoenix and Scottsdale are at their lowest from June through September, and the museums, water parks and Salt River tubing all make sense then. For hiking, go north to Flagstaff, the White Mountains or the Mogollon Rim, where the elevation keeps temperatures much lower. In the desert, avoid hiking after early morning." },
  { question: "Do you need a car in Arizona?", answer: "You can manage without one in central Phoenix and Tempe, where light rail reaches downtown, the ballpark, the arena and the airport. For nearly everything else on this page you will want to drive. Fill the tank before leaving the interstate, and download your map, because there are long stretches north of Flagstaff with no signal." },
  { question: "What is closed right now?", answer: "When we checked in December 2026, the notable closures were Highway 89A through upper Oak Creek Canyon, with repairs expected through much of 2027; the West Fork trail near Sedona; Canyon Lake, through February 2027; the Audrey Headframe in Jerome; and the North Rim of the Grand Canyon, which shuts for the winter. The Air Force has also ended public tours of the aircraft boneyard in Tucson." },
];
