/**
 * Figures behind the moving guide. Researched December 26, 2026.
 * Commutes: Census ACS 2020-2024, table S0801, workers 16 and over who travel to work.
 * Sales tax: Arizona Department of Revenue rate table effective January 1, 2027,
 * state plus county plus city. Grocery tax is the city's; the state charges none.
 * Property tax: Tax Foundation, median tax as a share of median value, by county.
 * Refresh the commutes when the Census publishes the 2021-2025 file.
 */

export const CHECKED = 'December 26, 2026';

export interface Town {
  slug: string;
  minutes: number;
  fromHome: number;
  salesTax: string;
  groceryTax: string;
  rail: string;
}

export const TOWNS: Town[] = [
  { slug: 'tempe', minutes: 20.9, fromHome: 21.2, salesTax: '8.1%', groceryTax: '1.8%', rail: 'Light rail and streetcar' },
  { slug: 'scottsdale', minutes: 21.6, fromHome: 31.1, salesTax: '8.0%', groceryTax: '1.7%', rail: 'None' },
  { slug: 'tucson', minutes: 21.9, fromHome: 13.8, salesTax: '8.7%', groceryTax: 'None', rail: 'Streetcar' },
  { slug: 'casa-grande', minutes: 23.3, fromHome: 10.8, salesTax: '8.7%', groceryTax: '2.0%', rail: 'None' },
  { slug: 'chandler', minutes: 23.9, fromHome: 25.3, salesTax: '7.8%', groceryTax: '1.5%', rail: 'None' },
  { slug: 'mesa', minutes: 24.7, fromHome: 18.7, salesTax: '8.3%', groceryTax: 'None', rail: 'Light rail' },
  { slug: 'phoenix', minutes: 25.6, fromHome: 19.0, salesTax: '9.1%', groceryTax: 'None', rail: 'Light rail' },
  { slug: 'gilbert', minutes: 25.9, fromHome: 26.1, salesTax: '8.3%', groceryTax: '2.0%', rail: 'None' },
  { slug: 'oro-valley', minutes: 26.7, fromHome: 22.6, salesTax: '8.6%', groceryTax: 'None', rail: 'None' },
  { slug: 'glendale', minutes: 27.7, fromHome: 14.4, salesTax: '9.2%', groceryTax: '2.5%', rail: 'None' },
  { slug: 'marana', minutes: 27.7, fromHome: 21.7, salesTax: '8.6% to 9.2%', groceryTax: 'None', rail: 'None' },
  { slug: 'avondale', minutes: 28.1, fromHome: 14.8, salesTax: '8.8%', groceryTax: '2.5%', rail: 'None' },
  { slug: 'apache-junction', minutes: 28.1, fromHome: 13.7, salesTax: '8.7% to 9.1%', groceryTax: '2.4%', rail: 'None' },
  { slug: 'peoria', minutes: 28.2, fromHome: 22.8, salesTax: '8.1%', groceryTax: '1.6%', rail: 'None' },
  { slug: 'sahuarita', minutes: 28.6, fromHome: 16.9, salesTax: '8.1%', groceryTax: 'None', rail: 'None' },
  { slug: 'goodyear', minutes: 29.6, fromHome: 21.6, salesTax: '8.8%', groceryTax: '2.0%', rail: 'None' },
  { slug: 'surprise', minutes: 30.2, fromHome: 19.5, salesTax: '9.1%', groceryTax: 'None', rail: 'None' },
  { slug: 'florence', minutes: 30.9, fromHome: 28.5, salesTax: '10.2%', groceryTax: '2.0%', rail: 'None' },
  { slug: 'queen-creek', minutes: 31.1, fromHome: 25.5, salesTax: '8.55% to 8.95%', groceryTax: '2.25%', rail: 'None' },
  { slug: 'buckeye', minutes: 33.3, fromHome: 19.6, salesTax: '9.3%', groceryTax: '3.0%', rail: 'None' },
  { slug: 'san-tan-valley', minutes: 36.4, fromHome: 19.0, salesTax: '8.95%', groceryTax: 'None', rail: 'None' },
  { slug: 'maricopa-city', minutes: 36.6, fromHome: 22.2, salesTax: '9.2%', groceryTax: '2.0%', rail: 'None' },
];

/** Median property tax paid as a share of median home value */
export const PROPERTY_TAX: Record<string, number> = { maricopa: 0.0044, pinal: 0.005, pima: 0.007 };

export interface Climate { name: string; high: number[]; low: number[]; rain: number; hot: string }

/** NOAA normals, 1991 to 2020 */
export const CLIMATE: Climate[] = [
  { name: 'Phoenix', high: [67.6, 70.8, 78.1, 85.5, 94.5, 104.2, 106.5, 105.1, 100.4, 89.2, 76.5, 66.2], low: [46, 49, 54.5, 60.8, 69.5, 78.6, 84.5, 83.6, 78.1, 65.6, 53.7, 45.3], rain: 7.22, hot: '111' },
  { name: 'Casa Grande', high: [68.7, 72.6, 79.9, 87.5, 96.4, 105.8, 106.8, 105.3, 100.4, 90.7, 77.5, 67.6], low: [39.1, 41.5, 47.2, 53, 60.4, 69.9, 78.1, 77.3, 70.7, 56.9, 45.3, 38.4], rain: 7.91, hot: '117' },
  { name: 'Tucson', high: [66.5, 69.2, 75.8, 82.9, 91.8, 101.2, 100.2, 98.6, 95.1, 86.3, 75.1, 65.5], low: [40.8, 43.2, 48, 53.3, 61.8, 71.1, 76.3, 75.2, 70.4, 59, 47.9, 40.5], rain: 10.61, hot: '68' },
  { name: 'Prescott', high: [52.6, 55.2, 61.2, 67.8, 76.3, 87, 89.6, 87.2, 82.4, 72.9, 61.6, 51.9], low: [23.8, 26.4, 31.6, 37.3, 45, 53.6, 61, 59.7, 52.2, 40.1, 29.8, 23.6], rain: 16.46, hot: 'About one' },
  { name: 'Flagstaff', high: [43.4, 45.7, 52.2, 59.2, 68.1, 79.1, 82, 79.3, 74.1, 63.6, 52.1, 43], low: [17.6, 19.6, 23.8, 28.2, 34.6, 42.5, 51.4, 50.6, 42.5, 31.5, 23, 16.9], rain: 20.52, hot: 'None' },
];

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** Vehicle license tax, A.R.S. 28-5801. year 1 is the first twelve months of registration. */
export function vehicleTax(basePrice: number, year: number): number {
  const value = basePrice * 0.6 * 0.8375 ** (year - 1);
  return Math.max(10, (value / 100) * (year === 1 ? 2.8 : 2.89));
}

export interface PlanStep {
  /** days from the move, negative before it */
  day: number;
  /** a fixed point in the year, MM-DD: the first one after the move, or in the year after it */
  on?: string;
  nextYear?: boolean;
  /** what to show for a fixed date before the reader gives a moving day */
  when?: string;
  title: string;
  text: string;
  /** only shown when the reader ticks this */
  only?: 'renting' | 'buying' | 'car' | 'children' | 'pets' | 'medicare' | 'license';
}

export const PLAN: PlanStep[] = [
  { day: -120, title: 'Visit in the season you are least sure of', text: 'If the summer worries you, come in July. If you can only come once, spend a weekday here as well as a weekend, and drive to work and back at the hours you would really be driving.' },
  { day: -90, title: 'Start your professional license', text: 'Arizona recognizes many licenses from other states once you have held one for a year in good standing. It is an application with fees and sometimes an Arizona law exam, so begin before you need the paycheck.', only: 'license' },
  { day: -90, title: 'Talk to a lender and read a blank contract', text: 'Get the loan far enough along that you know your price, then ask for a blank copy of the purchase contract. The first ten days after an offer is accepted go quickly, and it helps to have read the form once without a deadline.', only: 'buying' },
  { day: -60, title: 'Ask movers for written estimates', text: 'Find out whether each company will carry your things itself or sell the job to somebody who will, and look up its federal number. Summer is the busy season, and from June to September you want the truck loaded and unloaded early in the day.' },
  { day: -60, title: 'Ask the new school what it needs', text: 'Schools want proof of age, proof that you live in Arizona and a vaccination record. Districts take students from outside their boundaries when there is room and must post their open seats, so call early if you hope for one.', only: 'children' },
  { day: -45, title: 'Read the lease for the deposit', text: 'A landlord in Arizona may not demand more than one and a half months’ rent up front, and that includes prepaid rent. Ask which electric company serves the building and whether water is billed separately.', only: 'renting' },
  { day: -30, title: 'Get the pet papers', text: 'Dogs and cats need a certificate from a veterinarian showing a current rabies vaccination if they are over three months old. Parts of southern Arizona had livestock-pest zones that restrict pet travel at the end of 2026, so look at the state map first.', only: 'pets' },
  { day: -30, title: 'Tell your Medicare plan', text: 'If you have an Advantage or drug plan and are leaving its area, you can change from the month before the move until two full months after it.', only: 'medicare' },
  { day: -14, title: 'Set up power and water', text: 'The address decides the electric company, so confirm it before you call. Phoenix asks for three business days to start water service. From May to October, have the power on before you arrive.' },
  { day: -7, title: 'Leave the citrus tree and the firewood', text: 'Citrus plants may not come into Arizona without certification, and the state asks people not to bring firewood. Houseplants in commercial potting mix are generally fine if they are free of pests.' },
  { day: 0, title: 'Carry water and start early', text: 'Carry water for everybody who is lifting. In summer, keep candles, medicine, electronics and anything that melts in the car with you and out of the truck.' },
  { day: 1, title: 'Have the car’s emissions tested', text: 'Around Phoenix and Tucson most gasoline cars need a test before they can be registered. Cars in their first five registration years, motorcycles and electric cars are exempt.', only: 'car' },
  { day: 1, title: 'License, title and registration', text: 'Arizona gives no grace period. Once you count as a resident, by taking a job here for example, the state expects you to get the license and register the car right away. Bring the title, the registration and the plates.', only: 'car' },
  { day: 7, title: 'Learn your thermostat and your price plan', text: 'Find out when your electric company’s expensive hours are, and set the thermostat to do its hardest work before they start.' },
  { day: 14, title: 'Register to vote', text: 'You need proof of citizenship and of where you live. Registration closes 29 days before each election.' },
  { day: 30, title: 'License the dog', text: 'Dogs need a county license once they have been here 30 days. It costs $15 to $22 a year for a spayed or neutered dog, depending on the county.', only: 'pets' },
  { day: 60, title: 'Check your health insurance deadline', text: 'A move can open a special enrollment period on HealthCare.gov. You generally have 60 days from the move, and must have been covered shortly before it.' },
  { day: 60, title: 'Answer the assessor', text: 'If the county assessor asks whether you live in the home, reply. An owner who does not is moved to the rental class and loses a credit worth up to $600 a year.', only: 'buying' },
  { day: 120, on: '04-01', when: 'The first April', title: 'Get ready for summer', text: 'Have the air conditioner serviced in spring, test the car battery, and find the shade cloth before the plants need it.' },
  { day: 270, on: '10-01', when: 'The first October', title: 'Look at the property tax bill', text: 'The first half is due October 1 and late after November 1. The second is due March 1 and late after May 1. Read the lines for special districts as well as the total.', only: 'buying' },
  { day: 330, on: '04-15', nextYear: true, when: 'The next April 15', title: 'File as a part-year resident', text: 'Your state return for the year of the move is due. Arizona has its own form for it, 140PY. The rate is a flat 2.5 percent.' },
];