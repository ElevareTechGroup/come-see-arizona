/**
 * Every photograph on the site. Each one is a real, openly licensed picture of
 * the place named in `place`, from Wikimedia Commons unless `page` says otherwise. Resized WebP copies are in
 * public/photos, named by key and width, with a JPEG copy for link previews.
 *
 * Rules: never add a generated image, and never use a photo of somewhere else
 * as a stand-in. If there is no real photo of a place, show no photo.
 */
export interface PhotoRecord {
  path: string;
  w: number;
  h: number;
  /** Width of the largest copy in public/photos. */
  max: number;
  place: string;
  credit: string;
  license: string;
  /** Where the photo was published, when that is not Wikimedia Commons. */
  page?: string;
}

const records = {
  hopi: {path: "c/cf/Grand_Canyon_NP_Hopi_Point_Sunrise_0022_(5446230117).jpg", w: 6000, h: 3320, max: 1920, place: "Sunrise from Hopi Point, Grand Canyon", credit: "Grand Canyon National Park", license: "Public domain"},
  canyonstorm: {path: "a/a3/0296_Grand_Canyon_Hopi_Point_-_Storm_Clearing_to_the_East_(5596549784).jpg", w: 8000, h: 2697, max: 1920, place: "Storm clearing at Hopi Point, Grand Canyon", credit: "Grand Canyon National Park", license: "CC BY 2.0"},
  southrim: {path: "3/31/Canyon_River_Tree_(165872763).jpeg", w: 2048, h: 1315, max: 1280, place: "Grand Canyon", credit: "Lennart Sikkema", license: "CC BY 3.0"},
  mather: {path: "3/3e/Mather_Point_Grand_Canyon_South_Rim.jpg", w: 2134, h: 2848, max: 1280, place: "Mather Point, Grand Canyon", credit: "Colin.faulkingham", license: "Public domain"},
  monumentvalley: {path: "0/03/Monument_Valley_sunrise.jpg", w: 6016, h: 4000, max: 1280, place: "Sunrise at Monument Valley", credit: "Supercarwaar", license: "CC BY-SA 4.0"},
  monumentsnow: {path: "a/a6/Snow_covered_Monument_Valley_sunrise_in_January.jpg", w: 5472, h: 2290, max: 1280, place: "Snow in Monument Valley", credit: "Mobilus In Mobili", license: "CC BY-SA 2.0"},
  horseshoe: {path: "a/a5/Grand_Canyon_Horseshoe_Bend.jpg", w: 21995, h: 11706, max: 1920, place: "Horseshoe Bend, near Page", credit: "Thomas Wolf, www.foto-tw.de", license: "CC BY-SA 3.0"},
  antelope: {path: "b/b5/USA_Antelope-Canyon.jpg", w: 1704, h: 2272, max: 1280, place: "Antelope Canyon, near Page", credit: "Lucas Löffler", license: "Public domain"},
  saguarodusk: {path: "6/67/2022-06-14_USA,_AZ,_Saguaro_DSC_6133_DxO.jpg", w: 6048, h: 4024, max: 1280, place: "Dusk in Saguaro National Park", credit: "Laurens R. Krol", license: "CC BY 4.0"},
  saguarosunset: {path: "b/b4/Saguaro_Sunset.jpg", w: 5328, h: 3552, max: 1920, place: "Saguaro National Park", credit: "Saguaro Pictures", license: "CC BY 3.0"},
  saguaroeast: {path: "8/89/Saguaro_National_Park_East,_Arizona,_USA_2024_19.jpg", w: 6000, h: 4000, max: 1280, place: "Saguaro National Park East", credit: "dconvertini", license: "CC BY-SA 2.0"},
  phoenix: {path: "b/b9/Downtown_Phoenix_Aerial_Looking_Northeast.jpg", w: 3300, h: 2550, max: 1920, place: "Downtown Phoenix", credit: "DPPed", license: "CC BY-SA 3.0"},
  tucson: {path: "d/d5/View_of_Tucson_from_Sentinel_Peak_2.jpg", w: 4000, h: 3000, max: 1920, place: "Tucson from Sentinel Peak", credit: "John Diebolt", license: "Public domain"},
  flagstaff: {path: "5/5a/Flagstaff_AZ_-_downtown_hotel.jpg", w: 800, h: 533, max: 800, place: "Downtown Flagstaff", credit: "SearchNet Media", license: "CC BY 2.0"},
  sedona: {path: "f/fc/Sedona,_Arizona_uptown.jpg", w: 7583, h: 5056, max: 1280, place: "Uptown Sedona", credit: "Quintin Soloviev", license: "CC BY 4.0"},
  bisbee: {path: "7/7a/Bisbee,_Arizona_mainstreet.jpg", w: 1616, h: 1080, max: 1280, place: "Main Street, Bisbee", credit: "Chad Johnson", license: "CC BY 2.0"},
  bisbeenight: {path: "0/03/Bisbee,_Arizona_at_night_(2235999775).jpg", w: 3648, h: 2352, max: 1280, place: "Bisbee at night", credit: "Kevin Dooley", license: "CC BY 2.0"},
  prescott: {path: "3/3b/Whiskey_Row_After_Prescott_Days_2013_-_panoramio.jpg", w: 6000, h: 4000, max: 1280, place: "Whiskey Row, Prescott", credit: "Chris English", license: "CC BY-SA 3.0"},
  jerome: {path: "e/e4/Jerome_Avenue,_Jerome,_Arizona.jpg", w: 1536, h: 1826, max: 1280, place: "Jerome Avenue, Jerome", credit: "Seasider53", license: "CC BY 4.0"},
  tombstone: {path: "a/a2/Tombstone_Main_street_61.jpg", w: 6016, h: 4016, max: 1280, place: "Tombstone", credit: "Gillfoto", license: "CC BY-SA 4.0"},
  yuma: {path: "e/e3/Old_Yuma_City_Hall.jpg", w: 3277, h: 1925, max: 1280, place: "Old City Hall, Yuma", credit: "Cbl62", license: "CC BY-SA 3.0"},
  scottsdale: {path: "f/fe/Scottsdale,_Arizona_(cropped).jpg", w: 7656, h: 4597, max: 1920, place: "Scottsdale", credit: "Quintin Soloviev", license: "CC BY 4.0"},
  oldtown: {path: "7/72/Old_town_scottsdale_sign.jpg", w: 1600, h: 1200, max: 1280, place: "Old Town Scottsdale", credit: "Dru Bloomfield", license: "CC BY 2.0"},
  mccormick: {path: "b/b8/231203-5_McCormick_Ranch_Golf_Club_course_and_lake.jpg", w: 8064, h: 6048, max: 1280, place: "McCormick Ranch, Scottsdale", credit: "Hunter Trick (TrickHunter)", license: "CC BY-SA 4.0"},
  mesa: {path: "6/6c/Mesa_Arts_Center_-_West_-_2009-09-16.JPG", w: 4000, h: 3000, max: 1920, place: "Mesa Arts Center", credit: "Cygnusloop99", license: "CC BY-SA 3.0"},
  tempe: {path: "2/28/231029-1_Hayden_Flour_Mill.jpg", w: 5978, h: 3954, max: 1920, place: "Hayden Flour Mill, Tempe", credit: "Hunter Trick (TrickHunter)", license: "CC BY-SA 4.0"},
  tempelake: {path: "3/36/Tempe_Town_Lake_(1).jpg", w: 4722, h: 3024, max: 1280, place: "Tempe Town Lake", credit: "Alan Stark", license: "CC BY-SA 2.0"},
  tempebridge: {path: "0/00/Light_Rail_Bridge_Over_Tempe_Town_Lake_(1).2011.jpg", w: 3089, h: 2059, max: 1280, place: "Light rail bridge, Tempe Town Lake", credit: "Alan Stark", license: "CC BY-SA 2.0"},
  chandler: {path: "9/9d/Neighborhoods_in_the_City_of_Chandler.jpg", w: 2592, h: 1728, max: 1920, place: "Chandler", credit: "Chandlernews", license: "CC BY-SA 4.0"},
  gilbert: {path: "c/cb/Gilbert-Gilbert_Heritage_District_as_viewed_from_Gilbert_Rd..jpg", w: 1080, h: 810, max: 1080, place: "Heritage District, Gilbert", credit: "Tony the Marine", license: "CC BY-SA 3.0"},
  glendale: {path: "a/a5/Glendale-Downtown_Glendale.jpg", w: 1080, h: 810, max: 1080, place: "Downtown Glendale", credit: "Tony the Marine", license: "CC BY-SA 3.0"},
  agritopia: {path: "9/98/Gardening_lots_for_rent_at_Agritopia.jpg", w: 3072, h: 2304, max: 1280, place: "Community garden at Agritopia, Gilbert", credit: "Robert Tewart", license: "CC BY 2.0"},
  peoria: {path: "3/32/Lake_Pleasant_Arizona.jpg", w: 2048, h: 1536, max: 1920, place: "Lake Pleasant, near Peoria", credit: "Shereth", license: "CC BY-SA 3.0"},
  surprise: {path: "3/3d/Surprise_Lake_Sign_by_Gage_Skidmore.jpg", w: 7786, h: 5022, max: 1920, place: "Surprise", credit: "Gage Skidmore", license: "CC BY-SA 3.0"},
  goodyear: {path: "0/01/Estrella_Mountain_Ranch_-_panoramio.jpg", w: 3648, h: 2056, max: 1920, place: "Estrella Mountain Ranch, Goodyear", credit: "Grant Berg", license: "CC BY-SA 3.0"},
  avondale: {path: "6/6a/2022_NASCAR_Ruoff_Mortgage_500_(4).jpg", w: 6000, h: 4000, max: 1280, place: "Phoenix Raceway, Avondale", credit: "Cpl. Brennan J. Beauton", license: "Public domain"},
  buckeye: {path: "0/0a/Buckeye-Downtown_Monroe_Ave.jpg", w: 4320, h: 3240, max: 1920, place: "Monroe Avenue, Buckeye", credit: "Marine 69-71", license: "CC BY-SA 4.0"},
  queencreek: {path: "3/38/Olive_grove_of_the_Queen_Creek_Olive_Mill.jpg", w: 4031, h: 2005, max: 1920, place: "Queen Creek Olive Mill", credit: "Beyond My Ken", license: "CC BY-SA 4.0"},
  paradisevalley: {path: "a/a9/Camelback_Mountain_2.jpg", w: 2048, h: 1536, max: 1920, place: "Camelback Mountain", credit: "Dru Bloomfield", license: "CC BY 2.0"},
  fountainhills: {path: "5/5b/Fountain_Hills,_Arizona.jpg", w: 2587, h: 1805, max: 1920, place: "Fountain Hills", credit: "Bernard Gagnon", license: "CC BY-SA 3.0"},
  cavecreek: {path: "4/4d/Cave_Creek-Welcome_to_Cave_Creek_Marker.JPG", w: 4320, h: 3240, max: 1920, place: "Cave Creek", credit: "Marine 69-71", license: "CC BY-SA 4.0"},
  carefree: {path: "8/8a/Carefree-_Carefree_Town_Marker.JPG", w: 4320, h: 3240, max: 1280, place: "Carefree", credit: "Marine 69-71", license: "CC BY-SA 4.0"},
  anthem: {path: "d/d6/Anthem,_Arizona.jpg", w: 6268, h: 4179, max: 1920, place: "Anthem", credit: "Quintin Soloviev", license: "CC BY 4.0"},
  litchfield: {path: "8/86/Litchfield_Park.jpg", w: 1792, h: 1216, max: 1792, place: "Litchfield Park", credit: "Marine 69-71", license: "CC BY-SA 4.0"},
  elmirage: {path: "a/a5/El_Mirage-2.JPG", w: 1667, h: 2260, max: 1280, place: "El Mirage", credit: "Marine 69-71", license: "CC BY-SA 4.0"},
  youngtown: {path: "2/2b/Maricopa_Lake,_Youngtown,_Az.jpg", w: 3888, h: 2592, max: 1280, place: "Maricopa Lake, Youngtown", credit: "Rob Cooley", license: "CC BY-SA 2.0"},
  suncity: {path: "2/29/Sun_City,_Arizona_(101300784).jpg", w: 1600, h: 1200, max: 1600, place: "Sun City from the air", credit: "Ken Lund", license: "CC BY-SA 2.0"},
  suncitywest: {path: "3/31/Sun_City_West_entrance_sign_20061227.jpg", w: 1852, h: 1838, max: 1280, place: "Sun City West", credit: "Mark Wagner", license: "CC BY 2.5"},
  wickenburg: {path: "8/8f/Wickenberg_-Frontier_Street.jpg", w: 1080, h: 810, max: 1080, place: "Frontier Street, Wickenburg", credit: "Tony the Marine", license: "CC BY-SA 3.0"},
  apachejunction: {path: "f/fa/2021_Superstition_Mountains_from_Lost_Dutchman_State_Park_2.jpg", w: 4032, h: 3024, max: 1920, place: "Superstition Mountains from Lost Dutchman State Park", credit: "Beyond My Ken", license: "CC BY-SA 4.0"},
  goldfield: {path: "0/06/Apache_Junction-Goldfield_Ghost_Town-Main_Street-3.JPG", w: 4608, h: 3456, max: 1280, place: "Goldfield Ghost Town, Apache Junction", credit: "Marine 69-71", license: "CC BY-SA 4.0"},
  goldcanyon: {path: "1/17/Gold_Canyon_Dinosaur.jpg", w: 2592, h: 1944, max: 1920, place: "Gold Canyon", credit: "Bernard Gagnon", license: "CC BY-SA 3.0"},
  santan: {path: "0/01/Queen_Creek-SanTan_Regional_Park-(A)_Gold_Mountain-1.jpg", w: 1783, h: 1183, max: 960, place: "San Tan Mountain Regional Park", credit: "Marine 69-71", license: "CC BY-SA 4.0"},
  florence: {path: "7/77/Main_Street_original_town-site_of_Florence_Arizona_National_Register_of_Historic_Places.jpg", w: 4320, h: 3240, max: 1920, place: "Main Street, Florence", credit: "Tony the Marine", license: "CC BY-SA 3.0"},
  maricopa: {path: "8/80/Maricopa_Arizona.jpg", w: 1536, h: 1360, max: 1536, place: "Maricopa", credit: "Chris J", license: "CC BY-SA 2.0"},
  casagrande: {path: "0/00/Casa_Grande-Casa_Grande_Union_High_School-1920-2.jpg", w: 8667, h: 5499, max: 1920, place: "Old Casa Grande Union High School", credit: "Tony the Marine", license: "CC BY-SA 3.0"},
  casagranderuins: {path: "6/69/CasaGrandeRuin.jpg", w: 2273, h: 1820, max: 1280, place: "Casa Grande Ruins, Coolidge", credit: "Greg Hume", license: "CC BY-SA 3.0"},
  picacho: {path: "3/34/Picacho_Peak_and_View_(38539211462).jpg", w: 3453, h: 2301, max: 1280, place: "Picacho Peak State Park", credit: "ksblack99", license: "Public domain"},
  arizonacity: {path: "8/89/AZCitySign.jpg", w: 2896, h: 2433, max: 1280, place: "Arizona City", credit: "ZTAT6", license: "CC BY-SA 4.0"},
  orovalley: {path: "b/ba/Pusch_Ridge_from_Oro_Valley.jpg", w: 2304, h: 1728, max: 1920, place: "Pusch Ridge from Oro Valley", credit: "Danman083.", license: "CC BY-SA 3.0"},
  marana: {path: "f/fa/View_of_the_Santa_Catalina_Mountains_from_West_Saguaro_National_Park_near_Tuscon,_AZ.jpg", w: 4000, h: 1897, max: 1920, place: "Santa Catalina Mountains from Saguaro National Park West", credit: "WClarke", license: "CC BY-SA 4.0"},
  sahuarita: {path: "8/84/Basgen-Sahuarita-townhall.JPG", w: 3008, h: 2000, max: 1280, place: "Sahuarita Town Hall", credit: "Brian Basgen", license: "CC BY-SA 3.0"},
  greenvalley: {path: "6/63/Green_Valley_rooftop.jpg", w: 2707, h: 1805, max: 1920, place: "Green Valley", credit: "Ken Bosma", license: "CC BY 2.0"},
  southtucson: {path: "8/83/Southtucson.JPG", w: 2816, h: 2112, max: 1280, place: "South Tucson", credit: "Rgper22008", license: "Public domain"},
  vail: {path: "e/ed/Vail,_Az_sign_2017.jpg", w: 1763, h: 2217, max: 1280, place: "Vail", credit: "0pen$0urce", license: "CC BY-SA 4.0"},
  verrado: {path: "f/f9/Main_Street,_Verrado,_Buckeye,_Arizona,_2007.jpg", w: 604, h: 453, max: 604, place: "Main Street, Verrado, Buckeye", credit: "PghPhxNfk", license: "CC BY-SA 4.0"},
  barrio: {path: "8/82/17th_Street,_Barrio_Viejo,_Tucson,_AZ.jpg", w: 5426, h: 4069, max: 1280, place: "17th Street, Barrio Viejo, Tucson", credit: "w_lemay", license: "CC BY-SA 2.0"},
  convent: {path: "5/55/Convent_Avenue,_Barrio_Viejo,_Tucson,_AZ.jpg", w: 5712, h: 4284, max: 1280, place: "Convent Avenue, Barrio Viejo, Tucson", credit: "w_lemay", license: "CC BY-SA 2.0"},
  roosevelt: {path: "a/ae/Phoenix,_AZ_Roosevelt_Row,_Bliss,_El_Mac_and_Kofie,_2011_-_panoramio.jpg", w: 4000, h: 3000, max: 1280, place: "Mural by El Mac and Kofie, Roosevelt Row, 2011", credit: "Chris English", license: "CC BY-SA 3.0"},
  rosson: {path: "f/f8/Historic_Heritage_Square,_Phoenix,_Arizona,_USA_(54220816056).jpg", w: 5771, h: 3847, max: 1280, place: "Rosson House, Heritage Square, Phoenix", credit: "Domenico Convertini", license: "CC BY-SA 2.0"},
  cathedral: {path: "4/4f/Cathedral_Rock_Water-27527-1.jpg", w: 2560, h: 1600, max: 1280, place: "Cathedral Rock from Red Rock Crossing", credit: "Ken Thomas", license: "Public domain"},
  cathedralstars: {path: "8/88/Milky_Way_over_Cathedral_Rock_-_34565702861.jpg", w: 7360, h: 4912, max: 1280, place: "Milky Way over Cathedral Rock", credit: "Coconino NF Photography", license: "CC0"},
  bellrock: {path: "b/b1/Sedona,_Bell_Rock,_Arizona,_USA_2024-5_1.jpg", w: 5607, h: 3738, max: 1280, place: "Courthouse Butte and Bell Rock, Sedona", credit: "dconvertini", license: "CC BY-SA 2.0"},
  courthouse: {path: "2/2b/Sedona,_Courthouse_Butte,_Arizona,_USA_2024-5_1.jpg", w: 5682, h: 3788, max: 1920, place: "Courthouse Butte, Sedona", credit: "dconvertini", license: "CC BY-SA 2.0"},
  devilsbridge: {path: "f/fa/DevilsBridgeSedona.jpg", w: 3456, h: 5184, max: 1280, place: "Devil's Bridge, Sedona", credit: "Colin Stepney", license: "CC BY-SA 4.0"},
  boynton: {path: "f/f6/Honanki_Ruins_cliff_dwelling.jpg", w: 2848, h: 4288, max: 1280, place: "Honanki cliff dwelling, near Sedona", credit: "Brady Smith; Coconino National Forest", license: "CC BY-SA 2.0"},
  westfork: {path: "d/da/West_Fork_of_Oak_Creek_Canyon_No._108_(30192637302).jpg", w: 4800, h: 3200, max: 1280, place: "West Fork of Oak Creek in fall", credit: "Coconino National Forest", license: "CC0"},
  oakcreek: {path: "a/ac/Oak_Creek_Canyon_02.jpg", w: 1944, h: 2592, max: 1280, place: "Oak Creek Canyon", credit: "Postdlf", license: "CC BY-SA 3.0"},
  sliderock: {path: "b/bc/Slide_Rock,_Oak_Creek_Canyon,_AZ_9-15_(21721214731).jpg", w: 2800, h: 2070, max: 1280, place: "Slide Rock State Park", credit: "Don Graham", license: "CC BY-SA 2.0"},
  balloon: {path: "d/d1/Hot_Air_Ballooning_Near_Sedona_Arizona-3.jpg", w: 4000, h: 3000, max: 1280, place: "Balloons near Sedona", credit: "Burley Packwood", license: "CC BY-SA 4.0"},
  humphreys: {path: "6/6d/San_Francisco_Peaks,_winter.jpg", w: 4800, h: 3600, max: 1280, place: "San Francisco Peaks in winter", credit: "Bob Blasi; Coconino National Forest", license: "CC BY-SA 2.0"},
  abineau: {path: "9/93/Abineau_Trail_is_a_steep_1,800_foot_climb_over_two_miles_up_the_slopes_of_the_San_Francisco_Peaks_through_Abineau_Canyon._The_trail_meets_the_Waterline_Trail_at_the_top,_which_can_be_followed_down_to_(21872708499).jpg", w: 4672, h: 3104, max: 1920, place: "Abineau Trail, San Francisco Peaks", credit: "Coconino National Forest", license: "CC0"},
  walnut: {path: "e/e5/Walnut_Canyon_Natl_Monument.jpg", w: 1440, h: 1080, max: 1280, place: "Walnut Canyon", credit: "William Wadas", license: "CC BY-SA 4.0"},
  lowell: {path: "a/a1/Clark_dome.jpg", w: 2550, h: 2265, max: 1280, place: "Clark Telescope dome, Lowell Observatory", credit: "Pretzelpaws", license: "CC BY-SA 3.0"},
  camelback: {path: "a/a9/Camelback_Mountain_2.jpg", w: 2048, h: 1536, max: 1920, place: "Camelback Mountain", credit: "Dru Bloomfield", license: "CC BY 2.0"},
  piestewa: {path: "b/b0/Piestewa_Peak_2.jpg", w: 3568, h: 2000, max: 1280, place: "Piestewa Peak", credit: "Ted Eytan", license: "CC BY-SA 2.0"},
  pinnacle: {path: "3/3a/Pinnacle_peak111.jpg", w: 4272, h: 2848, max: 1920, place: "Pinnacle Peak", credit: "Alexander Haynes", license: "CC BY-SA 3.0"},
  mcdowell: {path: "b/b1/Thompson_Peak_Bell_Pass.jpg", w: 1440, h: 1081, max: 1440, place: "McDowell Mountains", credit: "Wiwad", license: "CC BY 4.0"},
  southmountain: {path: "2/20/South_Mountain_Park,_Phoenix,_Arizona,_USA_(54403134809).jpg", w: 6000, h: 4000, max: 1920, place: "South Mountain Park, Phoenix", credit: "Domenico Convertini", license: "CC BY-SA 2.0"},
  papago: {path: "6/66/2013,_Hole_in_the_Rock,_Papago_Park_-_panoramio.jpg", w: 6000, h: 4000, max: 1280, place: "Hole in the Rock, Papago Park", credit: "Chris English", license: "CC BY-SA 3.0"},
  weavers: {path: "c/cb/Weavers_Needle-Peralta_view.jpg", w: 3264, h: 2448, max: 1920, place: "Weavers Needle from Peralta", credit: "Andrew Z. Colvin", license: "CC BY-SA 4.0"},
  whitetank: {path: "8/8b/07_white_tank_mountain.jpg", w: 550, h: 356, max: 550, place: "White Tank Mountains", credit: "Roger inkart.", license: "CC BY-SA 2.5"},
  estrella: {path: "7/7e/Estrella_Mountains_(4890099334).jpg", w: 7990, h: 4534, max: 1920, place: "Estrella Mountains", credit: "Alan Stark", license: "CC BY-SA 2.0"},
  sabino: {path: "a/a3/Sabino_Canyon,_2002.jpg", w: 2048, h: 1536, max: 1280, place: "Sabino Canyon, Tucson", credit: "Lee Adlaf", license: "CC BY 2.0"},
  tumamoc: {path: "d/db/Tumamoc_Hill_and_A_Mountain_from_Huerfano_Butte_area_2013.jpg", w: 4608, h: 3456, max: 1280, place: "Tumamoc Hill, Tucson", credit: "$1LENCE D00600D", license: "CC BY-SA 3.0"},
  southkaibab: {path: "3/39/South_Kaibab_Trail_October_2004.jpg", w: 2288, h: 1712, max: 1280, place: "South Kaibab Trail", credit: "Notary137", license: "Public domain"},
  brightangel: {path: "d/da/Grand_Canyon_National_Park_-_South_-_03.jpg", w: 6350, h: 2915, max: 1280, place: "Bright Angel Trail", credit: "Jarek Tuszyński", license: "CC BY-SA 4.0"},
  northkaibab: {path: "0/00/Grand_Canyon_North_Rim_(22_July_2024)_2.jpg", w: 4624, h: 3472, max: 1280, place: "North Rim, Grand Canyon", credit: "Buidhe", license: "CC BY-SA 4.0"},
  havasu: {path: "4/41/New_havasu_falls.JPG", w: 2472, h: 3296, max: 1280, place: "Havasu Falls", credit: "Gonzo fan2007", license: "CC BY-SA 3.0"},
  montezuma: {path: "f/f6/2021_Montezuma_Castle_3.jpg", w: 2910, h: 2800, max: 1280, place: "Montezuma Castle", credit: "Beyond My Ken", license: "CC BY-SA 4.0"},
  tuzigoot: {path: "e/e5/Tuzigoot_December_2013_1.JPG", w: 2448, h: 3264, max: 1280, place: "Tuzigoot", credit: "Fredlyfish4", license: "CC BY-SA 3.0"},
  wupatki: {path: "6/6a/Wukoki_Ruin.tif", w: 3872, h: 2592, max: 1280, place: "Wukoki Pueblo, Wupatki National Monument", credit: "Stephen M Alden", license: "CC BY-SA 3.0"},
  sanxavier: {path: "b/b6/San_Xavier_del_Bac_in_overcast_weather.jpg", w: 2638, h: 2638, max: 1280, place: "Mission San Xavier del Bac", credit: "Keyany", license: "CC BY-SA 4.0"},
  petrified: {path: "5/51/Jasper_Forest_at_Petrified_Forest_NP_in_AZ_12.jpg", w: 2048, h: 1536, max: 1280, place: "Jasper Forest, Petrified Forest National Park", credit: "Jeffhollett", license: "CC BY-SA 4.0"},
  heard: {path: "0/0f/HeardMuseum_May2013.jpg", w: 3456, h: 2592, max: 1920, place: "Heard Museum, Phoenix", credit: "Yassie", license: "CC BY-SA 3.0"},
  taliesin: {path: "d/df/Taliesin_West_Complex_DSCN2137.jpg", w: 1600, h: 1200, max: 1280, place: "Taliesin West, Scottsdale", credit: "Lar (primary) User:Lar (secondary)", license: "Public domain"},
  mim: {path: "e/e6/Phoenix-Musical_Instrument_Museum-2.jpg", w: 3264, h: 2448, max: 1280, place: "Musical Instrument Museum, Phoenix", credit: "Marine 69-71", license: "CC BY-SA 4.0"},
  desertgarden: {path: "9/9e/Desert_Botanical_Garden_SW01.jpg", w: 4928, h: 3264, max: 1280, place: "Desert Botanical Garden, Phoenix", credit: "Scotwriter21", license: "CC BY-SA 4.0"},
  odysea: {path: "5/50/OdySea_Aquarium_Arizona.jpg", w: 4436, h: 3072, max: 1280, place: "OdySea Aquarium, Scottsdale", credit: "Richard N Horne", license: "CC BY-SA 4.0"},
  zoo: {path: "e/ef/PhxZooEntrance.JPG", w: 2828, h: 1885, max: 1280, place: "Phoenix Zoo", credit: "Jedijoe82", license: "CC BY-SA 3.0"},
  route66: {path: "f/f1/Birthplace_Of_Historic_Route_66_sign_Seligman_AZ_2026-04-07_11-24-45.jpg", w: 5818, h: 3879, max: 1280, place: "Historic Route 66, Seligman", credit: "G. Edward Johnson", license: "CC BY 4.0"},
  seligman: {path: "e/e9/Route_66_-_Seligman_-_Arizona_-_panoramio.jpg", w: 3872, h: 2592, max: 1280, place: "Route 66 sign, Seligman", credit: "Pavel Špindler", license: "CC BY 3.0"},
  laposada: {path: "7/74/La_Posada_Hotel,_Winslow,_Arizona_(34841041932).jpg", w: 2048, h: 1536, max: 1280, place: "La Posada Hotel, Winslow", credit: "dvs", license: "CC BY 2.0"},
  elcharro: {path: "5/56/El_Charro_Restaurant_2.jpg", w: 3072, h: 2304, max: 1280, place: "El Charro Café, Tucson", credit: "https://www.flickr.com/photos/daquellamanera/", license: "CC BY 2.0"},
  bianco: {path: "f/f7/Phoenix-The_Baird_Machine_Shop-1929-Phoenix_Heritage_Square.jpg", w: 1080, h: 810, max: 1080, place: "Pizzeria Bianco, Heritage Square, Phoenix", credit: "Tony the Marine", license: "CC BY-SA 3.0"},
  phoenician: {path: "f/f6/The_Phoenician_resort.jpg", w: 10327, h: 7745, max: 1280, place: "The Phoenician, Scottsdale", credit: "Quintin Soloviev", license: "CC BY 4.0"},
  biltmore: {path: "9/91/Arizona_Biltmore_Hotel_in_2026.jpg", w: 6988, h: 4193, max: 1920, place: "Arizona Biltmore, Phoenix", credit: "Quintin Soloviev", license: "CC BY 4.0"},
  royalpalms: {path: "2/20/Royal_Palms_(46389078581).jpg", w: 2798, h: 3732, max: 1280, place: "Royal Palms, Phoenix", credit: "Dale Cruse", license: "CC BY 2.0"},
  valleyho: {path: "8/8c/Valley_Ho_Hotel.jpg", w: 1024, h: 768, max: 1024, place: "Hotel Valley Ho, Scottsdale", credit: "Dru Bloomfield:At home in Scottsdale", license: "CC BY 2.0"},
  sancarlos: {path: "c/ce/Maruqee_shot_of_Hotel_San_Carlos_in_Phoenix,_Ariz..jpg", w: 593, h: 480, max: 593, place: "Hotel San Carlos, Phoenix", credit: "Shaynedwyer", license: "CC BY-SA 3.0"},
  eltovar: {path: "d/d3/El_Tovar_Grand_Canyon_Village_09_2017_5284.jpg", w: 3761, h: 1800, max: 1280, place: "El Tovar Hotel, Grand Canyon", credit: "Mariordo (Mario Roberto Durán Ortiz)", license: "CC BY-SA 4.0"},
  arena: {path: "b/b9/Mortgage_Matchup_Center.webp", w: 1215, h: 911, max: 960, place: "Mortgage Matchup Center, Phoenix", credit: "Wikifan3934564", license: "CC BY-SA 4.0"},
  chasefield: {path: "a/a2/Reserve_A-10_Warthogs_Flyover_2023_World_Series_(8099146).jpg", w: 3785, h: 2521, max: 1280, place: "Chase Field, Phoenix, 2023 World Series", credit: "U.S. Air Force photo by Staff Sgt. Tyler J. Bolken", license: "Public domain"},
  stadium: {path: "d/d1/State_Farm_Stadium_2022.jpg", w: 3586, h: 1849, max: 1280, place: "State Farm Stadium, Glendale", credit: "Troutfarm27", license: "CC BY-SA 4.0"},
  springtraining: {path: "2/2a/SpringTrainingHoHoKamPark.jpg", w: 3072, h: 2304, max: 1280, place: "Spring training at Hohokam Park, Mesa", credit: "Andy Jou", license: "CC BY 2.0"},
  sloan: {path: "d/d7/Sloan_Park_during_Spring_Training_(2023).jpg", w: 4032, h: 2268, max: 1280, place: "Spring training at Sloan Park, Mesa", credit: "Chew", license: "CC BY 4.0"},
  fashion: {path: "8/8a/Fashion_Square_-_East_Addition_Entrance_South_-_2010-01-24.JPG", w: 4000, h: 3000, max: 1280, place: "Scottsdale Fashion Square", credit: "Cygnusloop99", license: "CC BY-SA 3.0"},
  convention: {path: "1/10/Phoenix_Convention_Center_-_South_on_3rd_St_-_2009-07-06.jpg", w: 6785, h: 2267, max: 1280, place: "Phoenix Convention Center", credit: "Cygnusloop99", license: "CC BY-SA 3.0"},
  orpheum: {path: "d/df/Orpheum_Theater-1.jpg", w: 2245, h: 3124, max: 1280, place: "Orpheum Theatre, Phoenix", credit: "Visitor7", license: "CC BY-SA 3.0"},
  skyharbor: {path: "1/15/Sky_Harbor_-_2008-08-29_-_Control_Tower_(cropped).jpg", w: 2044, h: 1753, max: 1280, place: "Control tower, Phoenix Sky Harbor", credit: "Cygnusloop99", license: "CC BY-SA 3.0"},
  lightning: {path: "4/4d/Blue_Lighting_in_the_Desert_02.jpg", w: 6000, h: 4000, max: 1280, place: "Monsoon lightning over the desert", credit: "Digitalintuitive", license: "CC BY-SA 4.0"},
  lightning2: {path: "0/03/Monsoon_Lightning_Strike,_Table_Mesa.jpg", w: 3872, h: 2592, max: 1280, place: "Lightning over Table Mesa", credit: "Shredex", license: "CC BY-SA 3.0"},
  watson: {path: "4/47/Watson_Lake_2.JPG", w: 2592, h: 1944, max: 1280, place: "Watson Lake, Prescott", credit: "Benjamin Cody", license: "CC BY-SA 3.0"},
  arcosanti: {path: "a/a8/Arcosanti_Cliff_View.png", w: 5184, h: 2886, max: 1280, place: "Arcosanti", credit: "Carwil", license: "CC BY-SA 4.0"},
  saltriver: {path: "1/17/Bridge_over_Salt_River_(6827992800).jpg", w: 5298, h: 4053, max: 960, place: "Bridge over the Salt River", credit: "Alan Stark", license: "CC BY-SA 2.0"},
  deserthills: {path: "flickr/2341071260", w: 1024, h: 680, max: 1024, place: "A home in Desert Hills, north of Phoenix", credit: "Ben Freedman", license: "CC BY 2.0", page: "https://www.flickr.com/photos/24763767@N03/2341071260/"},
  saguarolake: {path: "8/8c/Saguaro_Lake_Arizona-Desert_Rage_III_Adventure_Race.jpg", w: 2592, h: 1944, max: 960, place: "Saguaro Lake", credit: "Taken by Rick Eastman", license: "Free use"},
} satisfies Record<string, PhotoRecord>;

export type PhotoKey = keyof typeof records;
export const PHOTOS: Record<PhotoKey, PhotoRecord> = records;

const WIDTHS = [500, 960, 1280, 1920] as const;

/** Widths on disk in public/photos: the standard ones that fit, then the largest copy. */
function widthsOf(photo: PhotoRecord): number[] {
  return [...WIDTHS.filter(w => w < photo.max), photo.max];
}

/** Single URL, for fields that hold a plain string (schema, og:image, data). */
export function photoSrc(key: PhotoKey, width: (typeof WIDTHS)[number] = 1280): string {
  const widths = widthsOf(PHOTOS[key]);
  const usable = widths.filter(w => w <= width);
  return `/photos/${key}-${usable.length > 0 ? usable[usable.length - 1] : widths[0]}.webp`;
}

/** JPEG copy for link previews, since some apps do not show WebP. */
export function shareImage(src: string): string {
  return src.replace(/^(\/photos\/\w+)-\d+\.webp$/, '$1-share.jpg');
}

export function photoSrcSet(photo: PhotoRecord): string | undefined {
  const key = keyByPath.get(photo.path);
  return key ? widthsOf(photo).map(w => `/photos/${key}-${w}.webp ${w}w`).join(', ') : undefined;
}

export function photoPage(photo: PhotoRecord): string {
  return photo.page ?? `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(photo.path.split('/').pop() ?? '')}`;
}

export function licenseUrl(license: string): string | undefined {
  if (license === 'CC0') return 'https://creativecommons.org/publicdomain/zero/1.0/';
  const match = license.match(/^CC (BY(?:-SA)?) (\d\.\d)/);
  return match ? `https://creativecommons.org/licenses/${match[1].toLowerCase()}/${match[2]}/` : undefined;
}

const keyByPath = new Map((Object.keys(PHOTOS) as PhotoKey[]).map(key => [PHOTOS[key].path, key] as const));

const bySrc = new Map<string, PhotoRecord>(
  (Object.keys(PHOTOS) as PhotoKey[]).flatMap(key =>
    WIDTHS.map(w => [photoSrc(key, w), PHOTOS[key]] as const)),
);

export function findPhoto(src: string | undefined): PhotoRecord | undefined {
  return src ? bySrc.get(src) : undefined;
}
