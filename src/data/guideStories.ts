import type { PhotoKey } from './photos';

export interface GuideFeature {
  /** none when we have no photograph that shows the place */
  photo?: PhotoKey;
  body: string[];
}

export interface GuideStory {
  /** the long write-up that leads each section, by place name */
  features: Record<string, GuideFeature>;
  /** places shown with a picture */
  cards: Record<string, PhotoKey>;
}

/** Long write-ups and pictures for the statewide guides. Checked December 2026. */
export const GUIDE_STORIES: Record<string, GuideStory> = {
  "outdoor-adventures": {
    features: {
      "Camelback Mountain": {
        photo: 'camelback',
        body: [
          "Two trails reach the 2,704-foot summit, and neither is an easy walk. Echo Canyon, on the west side, climbs roughly 1,280 feet in a little over a mile, with handrails set into the steepest rock. Cholla, on the east, is longer and gentler for the first half, then narrows to a scramble along an exposed ridge.",
          "The reward is a view across the whole Valley, from downtown Phoenix to the Superstition Mountains, with jets descending toward Sky Harbor below you. Parking at Echo Canyon is limited and fills early on winter weekends, so a weekday at first light is the time to go. Dogs are not allowed on either summit trail.",
        ],
      },
      "Cathedral Rock": {
        photo: 'cathedral',
        body: [
          "From a distance the climb looks improbable. The trail covers only about six tenths of a mile each way, but it gains more than 700 feet over open sandstone, following stone cairns up ledges and through one steep crack where most people use their hands. Shoes with good grip matter more here than fitness.",
          "It ends at a saddle between the spires, with a sheer drop on the far side and the Verde Valley spread out beyond. Late afternoon gives the warmest color, though you will need a headlamp if you stay for the last of it. Anyone uneasy with heights can enjoy the same formation from the creek at Red Rock Crossing.",
        ],
      },
      "Sabino Canyon": {
        photo: 'sabino',
        body: [
          "A narrow paved road climbs nearly four miles into the Santa Catalina Mountains here, closed to private cars and crossing the creek on stone bridges built during the 1930s. When snow melts on Mount Lemmon, or after a strong summer storm, water runs over the tops of the bridges and walkers take off their shoes to get across.",
          "The simplest visit is to ride the electric shuttle to the last stop and walk back down, among saguaros on the slopes and cottonwoods beside the water. For a longer day, take the Bear Canyon side to Seven Falls, a round trip of about eight and a half miles from the visitor center with several creek crossings.",
        ],
      },
    },
    cards: {
      "McDowell Sonoran Preserve": 'mcdowell',
      "Lost Dutchman State Park": 'apachejunction',
      "Lake Pleasant": 'peoria',
      "Bright Angel Trail": 'brightangel',
      "Humphreys Peak": 'humphreys',
    },
  },
  "golf": {
    features: {
      "Troon North": {
        photo: 'pinnacle',
        body: [
          "Tom Weiskopf and Jay Morrish designed the Monument course, which opened in 1990 and helped establish the style that north Scottsdale is now known for: narrow ribbons of green laid through desert that has otherwise been left alone. Its name comes from the enormous boulder in the middle of the third fairway, which leaves you to choose a side.",
          "The second course, the Pinnacle, followed a few years later and plays closer to the granite peak it is named for. Both ask for accuracy, since a drive that misses the fairway generally stays missed. First-time visitors tend to enjoy themselves more from the forward tees, where the views are just as good.",
        ],
      },
      "Papago Golf Club": {
        photo: 'papago',
        body: [
          "Phoenix opened its municipal showpiece in 1963 on land beside the red buttes of Papago Park. William F. Bell designed it on a generous scale, with broad fairways and mature trees, and in 1971 it hosted the U.S. Amateur Public Links championship. Arizona State University’s golf teams now practice here.",
          "It makes a sensible first round of a trip, because there is far less cactus in play than on the resort courses to the north. The airport and downtown are both close, so it also suits the day you arrive or leave. Afterward you can walk up to Hole-in-the-Rock, in the same park, before dinner.",
        ],
      },
      "Sedona Golf Resort": {
        photo: 'bellrock',
        body: [
          "Few people think to bring clubs to Sedona, which is a pity. This course in the Village of Oak Creek rises and falls with the land, and the red rock formations stay in view for most of the round. The tenth is the hole people remember, a par 3 with Cathedral Rock standing behind the green.",
          "Because the course sits above 4,000 feet, it is noticeably cooler than Phoenix in summer and can start with frost on a winter morning. It also gives a mixed group an easy plan, with golf for some and the Bell Rock trails a few minutes up the road for everyone else.",
        ],
      },
    },
    cards: {},
  },
  "arts-and-culture": {
    features: {
      "Heard Museum": {
        photo: 'heard',
        body: [
          "Dwight and Maie Heard founded this museum in 1929 to house their own collection, and it has since become one of the country’s leading institutions for American Indian art. Historic pottery, weaving and katsina dolls share the galleries with work by artists who are active now, which keeps the subject firmly in the present.",
          "Leave time for the exhibition on Indian boarding schools, where generations of Native children were sent after being separated from their families. It is difficult and carefully done, and many visitors say it is what stayed with them. The courtyards outside are a good place to sit for a while afterward.",
        ],
      },
      "Arcosanti": {
        photo: 'arcosanti',
        body: [
          "In 1970 the Italian architect Paolo Soleri, who had come to Arizona to study with Frank Lloyd Wright, began building an experimental town on a mesa north of Phoenix. He pictured several thousand people living closely together without cars. Only a small part was ever finished: a group of concrete vaults, domes and apartments above a dry canyon.",
          "A small community still lives and works there, casting the bronze bells that pay for much of its upkeep. Guided tours go through the foundry and the great open vault at the center of the site. It lies just off Interstate 17, which makes it a natural stop on the way to Sedona or Flagstaff.",
        ],
      },
      "Mission San Xavier del Bac": {
        photo: 'sanxavier',
        body: [
          "The church was built between 1783 and 1797 on a site where Father Eusebio Kino had founded a mission a century earlier. From the outside it is a study in white plaster and carved brick. Inside, the walls, the dome and the great altarpiece are crowded with painted saints, angels and curtains made of plaster.",
          "It stands on Tohono O’odham land and serves an active parish, so services take precedence over sightseeing. Weekday mornings are the quietest time to visit. A short path climbs the low hill to the east, where you can see the whole building against the Santa Rita Mountains.",
        ],
      },
    },
    cards: {
      "Musical Instrument Museum": 'mim',
      "ArtWalk in Old Town": 'oldtown',
    },
  },
  "family-fun": {
    features: {
      "Phoenix Zoo": {
        photo: 'zoo',
        body: [
          "The zoo opened in 1962 among the red buttes of Papago Park, and it soon took on a job of real importance. In the 1960s a group of nine Arabian oryx was brought here to breed as the species disappeared from the wild. By 1972 there were none left outside captivity, and animals descended from that herd later helped return the oryx to the Middle East.",
          "Arrive when the gates open and walk to the African savanna first, while the giraffes and lions are active. The shadier Arizona trail can wait until later in the morning. In winter the zoo reopens after dark for ZooLights, which draws a crowd of its own and needs a separate ticket.",
        ],
      },
      "Lowell Observatory": {
        photo: 'lowell',
        body: [
          "Percival Lowell founded this observatory in 1894 on a hill above Flagstaff, partly to study what he believed were canals on Mars. He was mistaken about those, but the telescope he installed in 1896 still stands, and in 1930 a young assistant named Clyde Tombaugh discovered Pluto here by comparing photographic plates.",
          "Arrive late in the afternoon and stay into the evening. By day you can tour the historic domes and see the instruments, and after dark the staff set up telescopes for visitors to look through. Flagstaff limits its outdoor lighting to protect the sky. Bring a warm layer even in July, since the town sits near 7,000 feet.",
        ],
      },
      "Kartchner Caverns": {
        body: [
          "Two cavers, Gary Tenen and Randy Tufts, squeezed through a crack in a sinkhole in 1974 and found an untouched limestone cave. They kept the secret for years, telling first the Kartchner family who owned the land and eventually the state. The caverns did not open to the public until 1999, after airlocks had been installed to protect the humidity inside.",
          "That caution is why the formations are still wet and still growing. The Rotunda and Throne Room tour runs all year and ends at a column 58 feet tall. The Big Room is open only from October to April, because bats return in the warmer months to raise their young. Reserve either one well ahead.",
        ],
      },
    },
    cards: {},
  },
  "nightlife": {
    features: {
      "The Nash": {
        photo: 'roosevelt',
        body: [
          "The club is named for Lewis Nash, a jazz drummer who grew up in Phoenix and went on to record with many of the music’s leading players. It opened in 2012 on Roosevelt Row, and from the start its purpose has been to teach as well as to present concerts. An education center has since been added next door.",
          "On one night you may hear a visiting headliner and on the next a student ensemble, both in front of an audience that came to listen. Arrive early enough to walk the neighborhood, where murals cover many of the walls and there are plenty of places to eat within a few blocks.",
        ],
      },
      "Rusty Spur Saloon": {
        photo: 'oldtown',
        body: [
          "The building went up in 1921 as a bank. The bank did not survive the Depression, but its vault did, and when the premises became a saloon in the 1950s the vault turned out to be a good place to keep the liquor. It is still used for that today.",
          "Expect a small room, a country band for much of the day and a crowd that mixes visitors with regulars who have been coming for years. Weekday afternoons are the time to get a seat. On weekend nights it is standing room, and much of the fun spills out onto Main Street.",
        ],
      },
      "The Palace": {
        photo: 'prescott',
        body: [
          "Prescott’s Whiskey Row burned on the night of July 14, 1900. According to the story told ever since, customers of the Palace carried its carved wooden bar out of the building and across the street to the courthouse plaza, where it survived. The saloon was rebuilt, the bar was put back, and it is still in use.",
          "The Palace traces its history to the 1870s, when Prescott was a territorial capital full of miners and politicians. Go for lunch if you want to look closely at the old photographs and the pressed ceiling, or in the evening if you would rather have the noise of the street. The courthouse square opposite is lovely after dark.",
        ],
      },
    },
    cards: {},
  },
  "sports": {
    features: {
      "Sloan Park": {
        photo: 'sloan',
        body: [
          "The Cubs have one of the largest followings in the Cactus League, and on a sunny weekend in March their ballpark in west Mesa feels like a piece of Chicago with better weather. It holds about 15,000 people, including a broad grass berm beyond the outfield fence.",
          "Tickets for weekend games go quickly once they are released. If you miss them, look for a weekday game against a team with a smaller following. The practice fields beside the stadium are worth an early visit, because players often work out there in the morning within a few yards of the fence.",
        ],
      },
      "Diamondbacks at Chase Field": {
        photo: 'chasefield',
        body: [
          "When Chase Field opened in 1998 it was the first ballpark in the country to combine a retractable roof with natural grass. The grass proved hard to keep alive and was replaced with an artificial surface in 2019, but the roof and the air conditioning remain the reason that summer baseball is possible in Phoenix.",
          "The Diamondbacks won the World Series here in 2001 and returned to it in 2023. A swimming pool beyond the right-center fence can be rented by groups. Light rail stops a short walk from the gates, which spares you the search for downtown parking.",
        ],
      },
      "Phoenix Raceway": {
        photo: 'avondale',
        body: [
          "Racing began at this one-mile oval in 1964, and its odd shape still sets it apart: a bend in the backstretch gives drivers room to fan out and cut the corner on restarts. Behind the track rises a rocky desert hillside where fans have long gathered to look down over the whole circuit.",
          "NASCAR visits twice a year, in spring and again in the fall. The infield garages were rebuilt so that visitors with the right pass can watch crews at work through glass. Bring ear protection for everyone in your group, and allow extra time for traffic when the race ends.",
        ],
      },
    },
    cards: {
      "Suns and Mercury": 'arena',
      "Westgate and State Farm Stadium": 'stadium',
    },
  },
  "spa-and-wellness": {
    features: {
      "Alvadora Spa": {
        photo: 'royalpalms',
        body: [
          "Royal Palms began as a private winter house. Delos Cooke, a New York financier, had it built at the foot of Camelback Mountain in the 1920s in the Spanish colonial style, and it became a hotel in 1948. The grounds still feel like those of a large house, with fountains, citrus trees and courtyards.",
          "The spa keeps the same intimate scale. Many of its treatment rooms open onto private courtyards, and the signature treatments draw on the citrus groves that once covered the property. If you have been put off by spas that feel like airports, start with this one, and stay for a drink in the garden afterward.",
        ],
      },
      "Castle Hot Springs": {
        body: [
          "One of Arizona’s earliest resorts opened in 1896 around a set of hot springs in the Bradshaw Mountains, and wealthy families came for the winter by train and stagecoach. During the Second World War it served recovering servicemen, among them a young John F. Kennedy. A fire in 1976 closed it, and it stood empty for some forty years.",
          "It reopened in 2019. The spring water emerges very hot and cools as it runs through a series of rock pools, so you can choose your temperature by moving up or down the canyon. A farm on the property supplies the kitchen. The price is high and the drive is long, and guests tend to regard both as part of the attraction.",
        ],
      },
    },
    cards: {},
  },
  "shopping": {
    features: {
      "Heard Museum Shop": {
        photo: 'heard',
        body: [
          "If you intend to buy a single piece of Native art, this is a good place to do it, and if you do not, it is still the best place to learn what to look for. Most of the stock comes directly from the artists: Navajo weavings, Hopi overlay silver, Zuni inlay, Pueblo pottery. The staff can tell you who made an object and how.",
          "Prices run from small carvings and earrings to museum-quality work, and nobody minds if you only look. Come early in your trip, even if you plan to buy elsewhere. After an hour here, the difference between careful work and the mass-produced kind becomes much easier to see. No museum ticket is required.",
        ],
      },
      "Main Street, Bisbee": {
        photo: 'bisbee',
        body: [
          "Copper made Bisbee rich, and its merchants built accordingly, in brick and stone along a street that bends with the canyon. When the mines closed in the 1970s, artists moved into the empty buildings, and about a dozen galleries now occupy what used to be banks, outfitters and dry goods stores.",
          "Begin near the Copper Queen Hotel and follow Main Street uphill, past antique shops, bookshops and studios where the maker is often behind the counter. The side streets are staircases, many of them long. If you can, arrive on a Friday and stay the night, so that you have the morning before the day visitors come.",
        ],
      },
      "Scottsdale Fashion Square": {
        photo: 'fashion',
        body: [
          "More than 200 stores and restaurants stretch along both sides of Camelback Road, from department stores to most of the luxury names with a presence in the state. In August even people who dislike malls end up here, because it is cool and you can walk a good distance without going outside.",
          "Old Town Scottsdale begins just to the south, across the canal, and the two work well together. Shop through the hottest part of the day, walk over to the galleries when the sun drops, and have dinner there. On a Thursday evening you will arrive in time for ArtWalk.",
        ],
      },
    },
    cards: {},
  },
  "day-trips": {
    features: {
      "Montezuma Castle": {
        photo: 'montezuma',
        body: [
          "The Sinagua people built this five-story dwelling into a limestone alcove about 900 years ago, high above the floodplain of Beaver Creek. Settlers who came across it in the nineteenth century credited the Aztec ruler Montezuma, who had no connection with the place, and the name has never been corrected.",
          "You see it from below, on a level paved path shaded by sycamores, and an hour is enough. The same ticket covers Tuzigoot, a hilltop pueblo near Clarkdale that you can walk through. Together they make a good first stop on the way to Jerome or Sedona, both less than an hour away.",
        ],
      },
      "Grand Canyon South Rim": {
        photo: 'southrim',
        body: [
          "If you have only one day, leave Phoenix by six and accept that you will see the canyon from the rim. Park once near the visitor center, walk a stretch of the paved Rim Trail and use the free shuttle buses, which reach overlooks that are closed to private cars for much of the year.",
          "With a night to spend, the visit changes completely. You can come in by the quieter east entrance, walk a short way down one of the trails the next morning and see the light at both ends of the day. Rooms inside the park sell out months ahead, though cancellations do appear, and Tusayan is just outside the gate.",
        ],
      },
      "Cactus Forest Loop Drive": {
        photo: 'saguaroeast',
        body: [
          "The eastern half of Saguaro National Park lies at the foot of the Rincon Mountains, and an eight-mile paved loop passes through thousands of the cactus it is named for. The road is one way for most of its length and has frequent places to stop, so it suits cyclists as well as drivers.",
          "Take the short Desert Ecology Trail partway around to learn what you are looking at. In late May and June the saguaros flower, opening at night and closing by the next afternoon. The park’s western half is on the far side of Tucson, close to the Arizona-Sonora Desert Museum, and deserves a separate day.",
        ],
      },
    },
    cards: {
      "Sedona": 'courthouse',
      "Jerome": 'jerome',
      "Prescott": 'watson',
      "Casa Grande Ruins National Monument": 'casagranderuins',
      "Wupatki and Sunset Crater": 'wupatki',
      "Antelope Canyon": 'antelope',
      "Horseshoe Bend": 'horseshoe',
      "Petrified Forest": 'petrified',
      "Bisbee": 'bisbeenight',
      "Tombstone": 'tombstone',
    },
  },
  "tours": {
    features: {
      "A balloon at sunrise": {
        photo: 'balloon',
        body: [
          "You will be asked to meet in the dark. The crew unrolls the balloon on the desert floor, inflates it with the burner, and before you have quite taken in the scale of it you are climbing over the side of the basket. There is very little sensation of leaving the ground, only of the ground moving away.",
          "The wind decides the route, sometimes high enough to see the whole Valley and sometimes low enough to startle a jackrabbit. Hot Air Expeditions and Rainbow Ryders both fly all year, and breakfast usually follows the landing. Wear closed shoes and layers, and keep the rest of the morning free.",
        ],
      },
      "Broken Arrow by Pink Jeep": {
        photo: 'courthouse',
        body: [
          "The trail shares its name with the 1950 western filmed in the area. It crosses open sandstone to Submarine Rock and the overlook at Chicken Point, then comes down a series of ledges known as the Devil’s Staircase. From the passenger seat the descent looks impossible, right up to the moment it is over.",
          "Pink Jeep is the only company permitted to run tours on this route, and the two-hour trip is its best known. Early and late departures have the best light. If you would rather go under your own power, hikers and mountain bikers use trails through the same country at no charge.",
        ],
      },
      "Titan Missile Museum": {
        body: [
          "From the 1960s to the 1980s, 54 Titan II missiles stood ready in underground silos in three states, 18 of them around Tucson. When the program ended, the others were dismantled. This one was preserved, with an unarmed missile still standing in its launch duct, and it is the only place where the public can see the complete installation.",
          "A guide leads you down 55 steps, through blast doors that weigh three tons apiece, and into the control room, where a volunteer from the group turns the launch key in a simulation. It lasts only a few minutes and leaves most people silent. The regular tour takes about 45 minutes, and longer ones are offered on certain days.",
        ],
      },
    },
    cards: {
      "The Desert Belle": 'saguarolake',
      "Queen Creek Olive Mill": 'queencreek',
      "The Horseshoe Bend float": 'horseshoe',
      "The Grand Canyon by helicopter": 'southrim',
    },
  },
};
