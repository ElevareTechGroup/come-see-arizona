/**
 * The moving guide, chapter by chapter. Researched December 26, 2026.
 * Text may contain links written as [words](/path). Every section lists where
 * its facts came from; an empty address means the document is not on a public
 * page we would send a reader to.
 */

import type { PhotoKey } from './photos';

export type Tool = 'towns' | 'cost' | 'car' | 'climate' | 'plan';

export interface GuideTable { caption: string; columns: string[]; rows: string[][] }

export interface GuidePart {
  id: string;
  nav: string;
  heading: string;
  body: string[];
  tool?: Tool;
  table?: GuideTable;
  /** shown under the table or tool */
  after?: string[];
  sources: [string, string][];
}

export interface Chapter {
  slug: string;
  name: string;
  title: string;
  tagline: string;
  description: string;
  photo: PhotoKey;
  card: string;
  lead: string;
  facts: [string, string][];
  parts: GuidePart[];
  closing: { title: string; ask: string };
}

const LAW = 'https://www.azleg.gov/ars/';
const RATES: [string, string] = ['Arizona Department of Revenue, rates for January 1, 2027', 'https://azdor.gov/sites/default/files/document/TPT_RATETABLE_01012027.pdf'];
const NORMALS: [string, string] = ['NOAA climate normals, 1991 to 2020', 'https://www.ncei.noaa.gov/products/land-based-station/us-climate-normals'];

const whereToLive: Chapter = {
  slug: 'where-to-live',
  name: 'Where to live',
  title: 'Choosing where to live',
  tagline: 'Twenty-two towns, compared on what you will notice every day',
  description: 'Compare 22 towns around Phoenix, Pinal County and Tucson by home price, average commute, sales tax, grocery tax and rail service, with the freeway work to expect through 2029.',
  photo: 'chandler',
  card: 'Commutes, prices, taxes and rail in 22 towns, with the freeway work ahead',
  lead: 'Most people who move here arrive with the name of one town, usually because a friend or a cousin lives there. It is worth looking further than that, because the choice will settle how long you drive, which electric company sends the bill, whether you pay tax on groceries and how warm the evenings stay in July.',
  facts: [
    ['Shortest average commute, in minutes', 'Tempe, 21'],
    ['Longest', 'City of Maricopa, 37'],
    ['Days at 100 degrees, Phoenix and Tucson', '111 and 68'],
  ],
  parts: [
    {
      id: 'compare',
      nav: 'Compare the towns',
      heading: 'Twenty-two towns side by side',
      body: [
        'Prices are three-month medians for every kind of home sold. The commute is the Census Bureau’s average for people who live in the town and travel to work, wherever they work, so it tells you how far the neighbors go and only hints at what your own drive would be.',
        'Sales tax is what you pay at an ordinary shop, with the state, county and city shares added together. Arizona does not tax groceries, although many of its cities do, and over a year the difference between a town that charges 3 percent and one that charges nothing is real money for a household that cooks.',
      ],
      tool: 'towns',
      sources: [
        ['Census Bureau, American Community Survey 2020 to 2024, table S0801', 'https://data.census.gov/table/ACSST5Y2024.S0801'],
        RATES,
      ],
    },
    {
      id: 'drive',
      nav: 'The drive to work',
      heading: 'The drive, and the roadwork ahead',
      body: [
        'Houses generally get cheaper as you move away from the middle of the Valley, with Queen Creek the expensive exception, and the commute is what you pay in exchange. People in Tempe and Scottsdale average 21 or 22 minutes to work. In Buckeye it is 33, and in San Tan Valley and the city of Maricopa it is more than 36, on a small number of roads in and out.',
        'Try the route before you choose the house, on a weekday, at the hour you would leave. Carpool lanes are reserved for two or more people from 6 to 9 in the morning and 3 to 7 in the afternoon on weekdays. Drivers of electric cars lost their exemption on September 30, 2025, and now need a passenger like everybody else. Arizona has no toll roads, so a text message asking you to pay a toll is a fraud.',
        'Traffic reports use names more often than numbers. The Papago is Interstate 10 west of downtown Phoenix, the Black Canyon is Interstate 17, and the Superstition is US 60 through Mesa. The Price, the Pima and the Agua Fria are all parts of Loop 101, while the Red Mountain, the Santan and the South Mountain are parts of Loop 202.',
      ],
      table: {
        caption: 'Freeway work to plan around, as of December 2026',
        columns: ['Where', 'What is being built', 'When it should finish'],
        rows: [
          ['I-10, Loop 202 to Casa Grande', 'A third lane each way for 26 miles', 'Late 2029'],
          ['Loop 202 Santan, Loop 101 to Val Vista Drive', 'One or two more lanes each way', '2027'],
          ['Loop 101, 75th Avenue to I-17', 'One more lane each way', 'Early summer 2027'],
          ['State Route 24, Loop 202 to Ironwood Drive', 'Rebuilding as a full freeway', 'Up to three and a half years from January 2027'],
          ['Loop 303, south of I-10 in Goodyear', 'Four new miles of freeway', 'About 2030'],
          ['I-10 in Tucson, Kino Parkway to Alvernon Way', 'A third lane each way', 'Mid-2028'],
        ],
      },
      sources: [
        ['Arizona Department of Transportation, I-10 corridor', 'https://i10wildhorsepasscorridor.com/'],
        ['City of Chandler, Loop 202', 'https://chandleraz.gov/residents/transportation/streets/road-construction/loop-202'],
        ['ADOT carpool lanes', 'https://azdot.gov/hov'],
        ['ADOT project pages', 'https://azdot.gov/projects'],
      ],
    },
    {
      id: 'areas',
      nav: 'Phoenix, Pinal or Tucson',
      heading: 'Phoenix, Pinal County or Tucson',
      body: [
        'Greater Phoenix has most of the jobs, the big airport and the longest list of towns to choose from. It is also the hottest of the three, with an average of 111 days a year at 100 degrees or more. Within the Valley a little height helps: the weather station at Carefree, some 1,400 feet above Sky Harbor airport, averages 81.',
        'Pinal County lies between the two cities and is where a good deal of the new building has gone. Casa Grande has its own employers and an average commute of 23 minutes. San Tan Valley, which became a town only in 2025, and Maricopa send most of their workers out along a few roads, and the widening of Interstate 10 will be part of life there until late 2029. Heat is no milder. Casa Grande averages 117 days at 100 degrees.',
        'Tucson sits at about 2,500 feet, which gives it cooler nights and 68 days at 100 degrees in an average year. Homes generally cost less than around Phoenix, although the typical property tax bill takes a larger share of the home’s value. The University of Arizona and Raytheon are the largest employers, summer brings more rain than Phoenix sees, and the buses and the streetcar are free to ride.',
        'Our [county pages](/explore) go through all three, with a page for each city, and the [price report](/housing-market) keeps the current medians.',
      ],
      sources: [
        NORMALS,
        ['Pima County annual financial report, 2025', 'https://www.azauditor.gov/sites/default/files/2026-03/PimaCountyJune30_2025FinancialReport.pdf'],
        ['Sun Tran fares', 'https://www.suntran.com/fares/'],
      ],
    },
    {
      id: 'rail',
      nav: 'Living by rail',
      heading: 'If you would rather take the train',
      body: [
        'It can be done, provided you choose the address for it. Light rail runs from downtown Phoenix through Tempe to Gilbert Road in Mesa, and a second line runs north and south through Phoenix, from Metro Parkway to Baseline Road. Tempe also has a three-mile streetcar. A ride costs $2 and a day’s travel is capped at $4.',
        'Scottsdale, Chandler, Gilbert, Glendale, Peoria, Surprise and the towns farther out have no rail at all. An extension into west Phoenix has been discussed for years and is still being planned, so please don’t buy a house on the strength of a line on a map. In Tucson the streetcar covers 3.9 miles between the university hospital and the Mercado District by way of downtown.',
      ],
      sources: [
        ['Valley Metro', 'https://www.valleymetro.org/'],
        ['Arizona’s Family on the west Phoenix extension, December 18, 2026', 'https://www.azfamily.com/2026/12/18/valley-metro-shares-latest-info-west-phoenix-light-rail-extension-proposal/'],
        ['Sun Tran and Sun Link', 'https://www.suntran.com/fares/'],
      ],
    },
    {
      id: 'renting',
      nav: 'Renting first',
      heading: 'The case for renting first',
      body: [
        'Buying straight away makes sense for somebody who already knows the area and the job. If you have never spent a summer here, don’t yet know which side of the Valley you will be working on, or are still choosing between Phoenix and Tucson, a year’s lease can cost a good deal less than selling a house you chose in a hurry.',
        'State law is on your side about the deposit. A landlord may not demand more than one and a half months’ rent, and that limit includes prepaid rent. After you move out and ask for it, you are owed an itemized list and whatever is left within 14 days, leaving out weekends and holidays. Cities have been barred from taxing long-term rent since January 2025, so a lease that still adds city rental tax deserves a question.',
        'The federal government publishes a benchmark rent for each area every year. It is set a little below the middle of the market and includes basic utilities, which makes it a useful check on whether an asking rent is high.',
      ],
      table: {
        caption: 'Federal benchmark rents from October 1, 2026, utilities included',
        columns: ['Area', 'Studio', 'One bedroom', 'Two bedrooms', 'Three bedrooms'],
        rows: [
          ['Maricopa and Pinal counties', '$1,390', '$1,493', '$1,734', '$2,287'],
          ['Pima County, with Tucson', '$978', '$1,092', '$1,405', '$1,946'],
        ],
      },
      sources: [
        ['Arizona law on rental deposits, A.R.S. 33-1321', LAW + '33/01321.htm'],
        ['The end of city rental tax, Laws 2023, chapter 204', 'https://www.azleg.gov/legtext/56leg/1r/laws/0204.htm'],
        ['HUD fair market rents, fiscal 2027', 'https://www.huduser.gov/portal/datasets/fmr.html'],
      ],
    },
  ],
  closing: {
    title: 'New to the Valley?',
    ask: 'Before you fall in love with a home, let’s take your daily commute for a test drive. We know these roads and what to expect when it matters most.',
  },
};

const whatItCosts: Chapter = {
  slug: 'what-it-costs',
  name: 'What it costs',
  title: 'What it costs to live here',
  tagline: 'Taxes, power, water, insurance and the car, with the arithmetic shown',
  description: 'Arizona living costs with sources: property tax by county, special tax districts, the 2.5 percent income tax, sales tax, electricity, water bills by city and a vehicle tax calculator.',
  photo: 'fountainhills',
  card: 'Taxes, power, water and insurance, with calculators for the house and the car',
  lead: 'Arizona takes a small share of your income and a small share of your home’s value. It collects more at the shop counter, and the climate collects its own share through the electric bill every summer. Taken together, living in Phoenix costs about what it does in the average American city, and the way the money goes out may be different from what you are used to.',
  facts: [
    ['State income tax', '2.5%'],
    ['Property tax on a typical Maricopa County home', '$1,983 a year'],
    ['Phoenix living costs, where 100 is average', '102.1'],
  ],
  parts: [
    {
      id: 'month',
      nav: 'Your monthly cost',
      heading: 'What a house would cost you each month',
      body: [
        'Choose a town and change anything you like. The price starts at the town’s current median and the property tax follows the county. The interest rate, insurance and utility figures are only there to start you off, so replace them with your own quotes as they come in.',
      ],
      tool: 'cost',
      sources: [['Tax Foundation, property tax by county', 'https://taxfoundation.org/data/all/state/property-taxes-by-state-county/']],
    },
    {
      id: 'property-tax',
      nav: 'Property tax',
      heading: 'Property tax, and the line below it',
      body: [
        'The typical homeowner in Maricopa County pays $1,983 a year on a home worth about $453,000. In Pinal County it is $1,636 and in Pima County $2,272, on homes worth less. Your bill is worked out from a figure called the limited property value, which can rise by no more than 5 percent a year, and only a tenth of that figure is taxed.',
        'Many newer communities add a second charge. When a city lets a developer pay for roads and pipes by forming a community facilities district, the people who buy there repay the cost through their tax bills. At Verrado’s rate, a home with a limited value of $300,000 owes about $852 a year on top of everything else. Read the tax bill for the actual address before you decide that two houses at the same price cost the same to own.',
        'If you will live in the home, make sure the county assessor knows it. Owners who live in their homes get a credit on school taxes worth up to $600 a year, and an unanswered letter from the assessor can take it away. Half of the bill is due on October 1 and is late after November 1; the other half is due on March 1 and late after May 1.',
      ],
      table: {
        caption: 'Community facilities district rates in Maricopa County, 2026',
        columns: ['Community', 'Rate per $100 assessed', 'Yearly cost at a limited value of $300,000'],
        rows: [
          ['Alamar, Avondale', '4.1500', '$1,245'],
          ['Tartesso West, Buckeye', '3.2904', '$987'],
          ['Festival Ranch, Buckeye', '3.2840', '$985'],
          ['Verrado District 1, Buckeye', '2.8391', '$852'],
          ['Marley Park, Surprise', '2.7294', '$819'],
          ['Vistancia North, Peoria', '2.6500', '$795'],
          ['Eastmark No. 2, Mesa', '2.6400', '$792'],
          ['Cadence, Mesa', '2.0700', '$621'],
          ['Estrella Mountain Ranch, Goodyear', '1.3000', '$390'],
          ['DC Ranch, Scottsdale', '0.2885', '$87'],
        ],
      },
      after: ['Some districts also charge a fixed assessment on each lot, which can be paid off early. Owners who are 65 or older, have lived in the home for two years and are under an income limit can ask to have the limited value frozen for three years. The limit for 2027 is $49,392 for one owner and $61,740 for two.'],
      sources: [
        ['Maricopa County tax rates, 2026', 'https://www.maricopa.gov/DocumentCenter/View/123385/Tax-Rate-2026-PDF'],
        ['Tax Foundation, property tax by county', 'https://taxfoundation.org/data/all/state/property-taxes-by-state-county/'],
        ['A.R.S. 42-13301 on limited value', LAW + '42/13301.htm'],
        ['A.R.S. 15-972 on the homeowner’s credit', LAW + '15/00972.htm'],
        ['Arizona Department of Revenue, 2027 limits', 'https://azdor.gov/sites/default/files/2023-03/PROPERTY_AnnualRatesAndAmounts.pdf'],
      ],
    },
    {
      id: 'income-tax',
      nav: 'Income tax',
      heading: 'Income tax, pensions and estates',
      body: [
        'Everybody pays the same 2.5 percent, however much they earn. For the 2025 tax year the standard deduction was $15,750 for a single person and $31,500 for a married couple. In the year you move you file as a part-year resident, on Form 140PY.',
        'Social Security is not taxed, and neither is military retirement pay. Pensions from the federal government and from Arizona’s own state and local governments get a deduction of up to $2,500. A private pension or one from another state’s government is taxed like other income. Arizona has no estate or inheritance tax, and it is a community property state, which matters to a married couple when they buy a house and again when they plan a will.',
      ],
      sources: [
        ['Arizona Form 140 booklet, 2025', 'https://azdor.gov/sites/default/files/document/FORMS_INDIVIDUAL_2025_140Booklet.pdf'],
        ['A.R.S. 43-1022 on what is subtracted', LAW + '43/01022.htm'],
        ['Department of Revenue, moving to Arizona', 'https://azdor.gov/individuals/moving-arizona'],
      ],
    },
    {
      id: 'sales-tax',
      nav: 'Sales tax',
      heading: 'Sales tax changes at the city limits',
      body: [
        'The state takes 5.6 percent, the county adds its share and the city adds its own. Among the larger places that comes to 7.8 percent in Chandler, 9.1 in Phoenix, 8.7 in Tucson and 10.2 in Florence. South Tucson, a separate city of about one square mile, charges 11.1. Outside any city limits it falls to 6.3 percent in Maricopa County and 6.1 in Pima.',
        'Restaurants are sometimes taxed at a higher rate than shops, as they are in Glendale, Goodyear and Peoria. A few cities go easier on expensive things: Buckeye and Goodyear, for example, charge a much lower city rate on a single item over $5,000. Voters passed a measure in November 2026 that stops cities from raising a grocery tax of 2 percent or more, and leaves existing rates where they are. You can see each town’s rates in our [comparison of 22 towns](/moving-to-arizona/where-to-live#compare).',
      ],
      sources: [
        RATES,
        ['Proposition 316, state publicity pamphlet', 'https://apps.azsos.gov/election/BallotMeasures/2026/2026-AZ-Publicity-Pamphlet.pdf'],
      ],
    },
    {
      id: 'car-tax',
      nav: 'The car',
      heading: 'Registering a car costs more than people expect',
      body: [
        'Registration itself is $8. The larger charge that comes with it is the vehicle license tax, which is based on what the car cost when it was new, whatever you paid for it. The state takes 60 percent of the original sticker price in the first year and lowers that value by 16.25 percent every year afterward.',
      ],
      tool: 'car',
      after: [
        'State sources do not agree on whether a used car brought in from elsewhere is counted from the year it was first registered anywhere or from its first year in Arizona. Ask the Motor Vehicle Division for a quote before you budget for an older car. Add $4 for the title, $1.50 for the air quality fee and, for most gasoline cars around Phoenix and Tucson, about $16 for an emissions test.',
        'The law requires insurance of at least $25,000 per person and $50,000 per accident for injuries, and $15,000 for property. Arizona drivers spent an average of $1,471 per insured car in 2024.',
      ],
      sources: [
        ['A.R.S. 28-5801, vehicle license tax', LAW + '28/05801.htm'],
        ['A.R.S. 28-4009, insurance minimums', LAW + '28/04009.htm'],
        ['State emissions program fees', 'https://www.myazcar.com/testing-info-and-fees'],
        ['National Association of Insurance Commissioners, 2024', 'https://content.naic.org/sites/default/files/2024-adb-average-premium-supplement.pdf'],
      ],
    },
    {
      id: 'power',
      nav: 'Electricity',
      heading: 'Electricity, and why the hour matters',
      body: [
        'You cannot choose your electric company. The address decides it, and the name of the town is no sure guide. Around Phoenix it will usually be APS or SRP, in Tucson it is usually Tucson Electric Power, and in Pinal County it may also be ED3 or Trico. Ask before you sign anything, because the companies have different prices and different expensive hours.',
        'Those hours are the ones to learn. On most plans electricity costs more in the late afternoon and evening, when everybody’s air conditioning is running, and people here cool the house early and let it drift until the price drops. Summer bills run well above the yearly average, so ask the seller or landlord for the last July and August.',
      ],
      table: {
        caption: 'The three large electric companies, December 2026',
        columns: ['Company', 'Expensive hours', 'What a home pays'],
        rows: [
          ['APS', 'Weekdays, 4 to 7 p.m., on its time-of-use plans', 'Rises about 9.65 percent from January 1, 2027'],
          ['SRP', '6 to 9 p.m. on the Conserve plan', 'About $166 a month on average, worked out from its 2025 increase'],
          ['Tucson Electric Power', 'Summer weekdays, from 3 to 7 in the afternoon', 'About $150 a month on average since December 1, 2026'],
        ],
      },
      after: ['The averages rest on different amounts of electricity and different dates, so they don’t show which company is cheapest. Mesa runs its own small electric utility downtown.'],
      sources: [
        ['APS on its 2027 rates', 'https://newsroom.aps.com/aps-shares-updated-customer-rates-and-protections-for-residential-customers'],
        ['APS plans', 'https://www.aps.com/en/Residential/Service-Plans/Compare-Service-Plans'],
        ['SRP plans', 'https://www.srpnet.com/price-plans/residential-electric/compare-plans'],
        ['TEP time of use', 'https://www.tep.com/time-of-use/'],
        ['State map of electric companies', 'https://azcc.gov/utilities/electric'],
      ],
    },
    {
      id: 'water-bill',
      nav: 'Water bills',
      heading: 'Water is cheaper than you may fear',
      body: [
        'The City of Phoenix compares its bill with other cities every year, using the same household for all of them. Water in the desert turns out to cost less than it does in much of California, although Tucson is noticeably dearer than the cities around Phoenix. The household in the comparison uses more water than the median home in Phoenix, so many bills are lower.',
      ],
      table: {
        caption: 'Monthly water and sewer bill for the same household, April 2026',
        columns: ['City', 'Water', 'Sewer', 'Together'],
        rows: [
          ['Chandler', '$34.10', '$31.80', '$65.90'],
          ['Scottsdale', '$46.86', '$27.09', '$73.95'],
          ['Tempe', '$61.32', '$25.97', '$87.29'],
          ['Peoria', '$63.27', '$25.71', '$88.98'],
          ['Phoenix', '$66.65', '$26.65', '$93.30'],
          ['Glendale', '$58.67', '$42.30', '$100.97'],
          ['Mesa', '$72.24', '$31.15', '$103.39'],
          ['Tucson', '$100.74', '$52.02', '$152.76'],
        ],
      },
      after: ['In the same comparison Dallas came to $103.02, Chicago to $103.12, San Diego to $231.73 and San Francisco to $431.42. Tucson raised its rates in July 2026 and Scottsdale changed its rates in November, after the comparison was made.'],
      sources: [['City of Phoenix, 2026 bill comparison', 'https://www.phoenix.gov/content/dam/phoenix/financesite/documents/investor-info/WATER-AND-WASTEWATER-UTILITY-BILL-COMPARISON-2026.pdf']],
    },
    {
      id: 'elsewhere',
      nav: 'Compared with home',
      heading: 'Compared with where you live now',
      body: [
        'A research group prices the same basket of goods and services in cities across the country every quarter, with 100 as the average. Phoenix comes out close to the middle. Housing is what pulls Arizona above the line: for the state as a whole the housing part of the index stood at 119.9 in the same quarter.',
        'Child care surprises some families. A place for an infant at a center averaged $15,964 across the state in 2024, and $10,920 with a licensed provider at home.',
      ],
      table: {
        caption: 'Cost of living index, third quarter of 2026',
        columns: ['City', 'Index'],
        rows: [['Dallas', '98.2'], ['Phoenix', '102.1'], ['Denver', '108.4'], ['Chicago', '114.1'], ['New York', '179.8']],
      },
      sources: [
        ['C2ER index, reported by the Tampa Bay Economic Development Council', 'https://tampabayedc.com/wp-content/uploads/2026/12/Q3-2026-COLI.pdf'],
        ['State figures, Missouri Economic Research and Information Center', 'https://meric.mo.gov/data/cost-living-data-series'],
        ['Child Care Aware, Arizona', 'https://info.childcareaware.org/hubfs/Pricing%20and%20Landscape%20Infograms/Pricing%20Sheets%20PDF/2024-2025-price-fact-sheet-child-care-affordability-Arizona.pdf'],
      ],
    },
  ],
  closing: {
    title: 'Have an address in mind?',
    ask: 'Send it to us and we will help you find out which companies serve it, what the last tax bill was, and whether it sits in a special district.',
  },
};

const buyingAHome: Chapter = {
  slug: 'buying-a-home',
  name: 'Buying a home',
  title: 'Buying a home in Arizona',
  tagline: 'The contract day by day, and what to ask about a desert house',
  description: 'How buying a home works in Arizona: inspection deadlines, escrow and closing, who pays what, HOA rules, new construction, solar, pools, wells and the records to check for any address.',
  photo: 'mccormick',
  card: 'The contract day by day, HOAs, new builds, and what to look up about an address',
  lead: 'No attorney runs the closing in Arizona, and you will probably never sit across a table from the seller. An escrow or title company holds the money and the papers, and the house becomes yours when the county records the deed. The part that needs your attention comes much earlier, in the ten days or so after your offer is accepted.',
  facts: [
    ['Usual inspection period', '10 days'],
    ['Tax on the sale of a home', 'None'],
    ['Most an HOA may charge for resale papers', '$400'],
  ],
  parts: [
    {
      id: 'contract',
      nav: 'The contract, day by day',
      heading: 'From accepted offer to keys',
      body: [
        'Most resale homes are sold on a standard form from the Arizona Realtors association. The periods below come from its August 2024 edition and can be changed by agreement. The form was revised in February 2026, so follow the dates in the contract you sign.',
      ],
      table: {
        caption: 'Standard periods in the Arizona resale contract',
        columns: ['When', 'What happens', 'Worth knowing'],
        rows: [
          ['Within 3 days', 'The seller gives you a written disclosure of what they know about the property', 'You may object until the inspection period ends, or 5 days after you receive it if that is later'],
          ['Within 5 days', 'The seller gives you five years of insurance claims on the house', 'Read it for water damage and roof claims'],
          ['Within 10 days', 'You inspect, then send one signed notice listing everything you object to', 'Send nothing in time and you go ahead with the house as it is'],
          ['5 days after your notice', 'The seller answers', 'Silence counts as a refusal'],
          ['5 days after the answer', 'You cancel, or accept the house without the refused repairs', 'Say nothing and you go ahead without them'],
          ['5 days after a low appraisal', 'You may cancel if the home is appraised below the price', 'Let the 5 days pass and you give up that right'],
          ['3 days before closing', 'You sign the loan papers or give notice that the loan could not be approved', 'Miss it and your deposit may be at risk'],
          ['Closing day', 'The county records the deed and you get the keys', 'Signing the papers a day or two earlier does not make it yours'],
        ],
      },
      after: [
        'Two details catch people out. You get one notice, so everything you want to raise has to be in it, and a conversation does not extend a deadline. Only a signed agreement does that. Failing to lock an interest rate, or finding yourself short of the down payment, does not count as failing to get the loan.',
      ],
      sources: [['Arizona Realtors residential resale contract, August 2024 edition', '']],
    },
    {
      id: 'closing-costs',
      nav: 'Who pays for what',
      heading: 'Who pays for what',
      body: [
        'By custom, and by the standard form unless you agree otherwise, the seller buys the title insurance that protects you, you buy the policy that protects your lender, and the two of you split the escrow fee. Property tax and HOA dues are divided at the closing date. Everything on that list can be negotiated. Arizona’s constitution forbids new taxes on the sale of a home, and recording a document costs $30.',
        'Before an agent can take you through a house you will be asked to sign a written agreement. That has been the rule since August 2024 for agents who use the multiple listing service, and the agreement has to state the agent’s fee as a definite amount or rate. The fee is negotiable, and you may still ask the seller to pay it. You don’t need an agreement to walk into an open house.',
        'Your lender must give you the final figures at least three business days before closing. When it is time to wire the money, call the escrow company on a number you already had. Criminals send convincing emails with changed instructions, and in one Arizona case a buyer lost $79,000 that way.',
      ],
      sources: [
        ['Arizona Constitution, article 9, section 24', 'https://www.azleg.gov/const/9/24.htm'],
        ['A.R.S. 11-475 on recording fees', LAW + '11/00475.htm'],
        ['National Association of Realtors, buyer agreements', 'https://www.nar.realtor/sites/default/files/2024-08/consumer-guide-written-buyer-agreements-2024-08-24.pdf'],
        ['Consumer Financial Protection Bureau on wire fraud', 'https://www.consumerfinance.gov/about-us/blog/mortgage-closing-scams-how-protect-yourself-and-your-closing-funds/'],
      ],
    },
    {
      id: 'address',
      nav: 'Check the address',
      heading: 'Eight things to look up about any address',
      body: ['All of these are free, and most take a few minutes. Do them before your inspection period ends, and before you make the offer if you can.'],
      table: {
        caption: 'Records to check for an address',
        columns: ['Question', 'Where to look'],
        rows: [
          ['Who supplies the water?', '[State map of water systems](https://azwatermaps.azwater.gov/cws), then ask to see a recent bill'],
          ['Who supplies the power?', '[State map of electric companies](https://azcc.gov/utilities/electric), then call to confirm'],
          ['Is it in a floodplain?', '[Maricopa County floodplain map](https://gis.maricopa.gov/FCD/FloodplainViewer/), or your county’s flood control district'],
          ['Are there earth fissures nearby?', '[Arizona Geological Survey](https://azgs.arizona.edu/geohazards/arizona-geohazards-resources/earth-fissures-subsidence), which maps them in five counties'],
          ['Is there a special tax district?', 'The special districts lines on the current property tax bill'],
          ['Is it under a flight path?', 'The seller must tell you in writing if the home is in the mapped area around a military airfield, such as Luke Air Force Base'],
          ['Has it been treated for termites?', '[State termite records](https://tarf.azda.gov/), searchable by address'],
          ['Which school district is it in?', 'Our [community pages](/explore) list the districts for every ZIP code we cover'],
        ],
      },
      sources: [
        ['Arizona Department of Water Resources', 'https://www.azwater.gov/cws'],
        ['Maricopa County floodplain information', 'https://www.maricopa.gov/959/Floodplain-Information'],
        ['A.R.S. 28-8484 on military airports', LAW + '28/08484.htm'],
      ],
    },
    {
      id: 'desert-house',
      nav: 'The desert house',
      heading: 'What to ask about a desert house',
      body: [
        'Start on the roof. The tiles on an Arizona house can look perfect while the waterproof layer beneath them has worn out, and that hidden layer is what a roofer will charge you to replace. Ask how old it is. Ask the same about the air conditioner, and ask for the service records, because it is the one machine in the house you cannot do without in July.',
        'A pool needs a barrier at least five feet high with a gate that closes and latches by itself, unless everybody living there is six or older, and the standard contract makes the buyer pay for bringing it up to the rule. Solar panels raise a different question, which is who owns them. A leased system or a solar loan may have to be transferred to you or paid off before the sale can close.',
        'Out past the city pipes there is more to read. A house with a well needs the ownership changed with the state after the sale, at $30 a well. A septic system has to be inspected within six months before the transfer. Some rural homes have water delivered by truck, and the seller of a small unsubdivided parcel outside city limits must tell you so in an affidavit at least a week before the transfer.',
        'Termite treatments are recorded with the state, and you can search the register by address. A new house comes with a pretreatment and a period of free re-treatment, and a clean inspection report is a snapshot of one day.',
      ],
      sources: [
        ['A.R.S. 36-1681 on pool barriers', LAW + '36/01681.htm'],
        ['A.R.S. 33-422 on rural land', LAW + '33/00422.htm'],
        ['Arizona Department of Water Resources on wells', 'https://www.azwater.gov/permitting-wells/faq-real-estate-agents-and-title-agents'],
        ['Consumer Financial Protection Bureau on solar loans', 'https://www.consumerfinance.gov/data-research/research-reports/issue-spotlight-solar-financing/'],
        ['Arizona Department of Environmental Quality on septic transfers', 'https://azdeq.gov/wqd-onsite-wastewater-notice-transfer-and-inspection'],
      ],
    },
    {
      id: 'hoa',
      nav: 'HOAs',
      heading: 'Living with a homeowners association',
      body: [
        'Many Arizona neighborhoods have an association, and its rules bind you from the day you own the house. State law gives you the right to read them first. Within ten days of learning about the sale, the seller or the association has to hand over the rules, the budget, the reserve study if there is one, recent minutes, pending lawsuits and any violation already recorded against the house.',
        'Read the minutes before the brochure, because that is where a leaking clubhouse roof or a coming increase in dues will show up. Fees for the documents are capped at $400 in total, with up to $100 more if you need them within 72 hours. An association can foreclose on a home over unpaid assessments only when the owner is at least 18 months or $10,000 behind.',
      ],
      sources: [
        ['A.R.S. 33-1806 on resale documents', LAW + '33/01806.htm'],
        ['A.R.S. 33-1807 on liens and foreclosure', LAW + '33/01807.htm'],
      ],
    },
    {
      id: 'new-homes',
      nav: 'New construction',
      heading: 'Buying a new house',
      body: [
        'Builders use their own contracts, which leave out much of what the standard form gives a buyer, so read the cancellation and deposit pages slowly. In most new subdivisions you must be given the state’s public report before you sign an offer. It covers water, flooding, special taxes and what is planned next door, and it is the most useful dull document you will be handed.',
        'If something is wrong with the house, a complaint to the Registrar of Contractors has to be filed within two years of closing or moving in, whichever came first. An independent inspection is worth having on a new home, both before you close and again before that period runs out.',
      ],
      sources: [
        ['A.R.S. 32-2183 on public reports', LAW + '32/02183.htm'],
        ['A.R.S. 32-1162 on complaints', LAW + '32/01162.htm'],
      ],
    },
    {
      id: 'title',
      nav: 'Marriage and title',
      heading: 'Marriage, title and what you leave behind',
      body: [
        'Arizona is a community property state. A home bought during a marriage generally belongs to both spouses, and both have to sign to buy or sell it. If one of you means to own it alone, the title company will probably ask the other to sign a disclaimer deed, and that is a good moment to talk to a lawyer.',
        'A beneficiary deed lets you name the person who should receive the house when you die, without probate court for that property. It has to be recorded while you are alive, and you can revoke it. The state’s homestead law also protects part of your equity from most creditors, though not from the mortgage lender.',
      ],
      sources: [
        ['A.R.S. 25-211 on community property', LAW + '25/00211.htm'],
        ['A.R.S. 33-405 on beneficiary deeds', LAW + '33/00405.htm'],
        ['A.R.S. 33-1101 on the homestead exemption', LAW + '33/01101.htm'],
      ],
    },
    {
      id: 'help',
      nav: 'Down payment help',
      heading: 'Help with a down payment',
      body: ['Funding comes and goes during the year, and the income limits change, so treat this as a list of places to ask. A lender who works with the program can tell you whether there is money in it this month.'],
      table: {
        caption: 'Down payment programs, December 2026',
        columns: ['Program', 'Where', 'What it offers', 'Status we found'],
        rows: [
          ['[Home Plus](https://homeplusaz.com/home-plus-dpa/)', 'Statewide', 'Up to 4 percent, for a borrower’s income up to $155,386', 'Open all year'],
          ['[Home in Five](https://homein5advantage.com/)', 'Maricopa County', 'Up to 6 percent, with an income limit and a class', 'Ask a lender'],
          ['[Open Doors](https://web-prod.phoenix.gov/content/dam/phoenix/housingsite/documents/homeownership/Open_Doors_Fact_Sheet_Eng.pdf)', 'City of Phoenix', 'Up to 10 percent of the price for first-time buyers, on homes up to $470,250', 'Limited reservations'],
          ['[HOME Consortium](https://www.tucsonaz.gov/Departments/Housing-and-Community-Development/Housing-Assistance/Down-Payment-Assistance-Program)', 'Tucson and Pima County', 'Up to 20 percent or $50,000, whichever is less, with price limits', 'Ask the city'],
          ['[Arizona Is Home](https://homeplusaz.com/arizona-is-home-dpa/)', 'Outside Maricopa and Pima counties', 'Help for buyers under an income limit', 'Money for 2026 is used up'],
        ],
      },
      after: ['This chapter is general information and no substitute for advice from a lawyer, a tax adviser or a lender about your own purchase.'],
      sources: [['Each program’s own page, linked in the table', '']],
    },
  ],
  closing: {
    title: 'Would you like a blank contract to read?',
    ask: 'Ask us for the current one. Reading it before you find a house is the easiest way to be calm about it afterward.',
  },
};

const workSchoolsHealth: Chapter = {
  slug: 'work-schools-health',
  name: 'Work, schools and health',
  title: 'Work, schools and health care',
  tagline: 'Who is hiring, how enrollment works and where the hospitals are',
  description: 'Arizona’s largest employers by county, professional license transfers, school enrollment and open enrollment rules, university residency, trauma centers and health insurance deadlines after a move.',
  photo: 'phoenix',
  card: 'Employers, license transfers, open enrollment and the hospitals',
  lead: 'A move usually turns on one of these three. The rules are kinder than in many states, in that a license may transfer with you and a child can often attend a school outside your own district, but each has a deadline or a waiting period that is easier to live with if you know about it early.',
  facts: [
    ['Minimum wage from January 1, 2027', '$15.65'],
    ['Kindergarten', 'Age 5 before September 1'],
    ['Resident tuition at a state university', 'After 12 months'],
  ],
  parts: [
    {
      id: 'employers',
      nav: 'The large employers',
      heading: 'Who employs people here',
      body: [
        'Hospitals, universities and government fill most of the top places, along with Amazon and the big stores. The counts come from each county’s own financial report. Some of Maricopa County’s appear to include jobs in the rest of the state.',
      ],
      table: {
        caption: 'Largest employers by county',
        columns: ['Rank', 'Maricopa County, 2025', 'Pima County, 2025', 'Pinal County, 2024'],
        rows: [
          ['1', 'Banner Health, 48,869', 'University of Arizona, 16,717', 'Pinal County, 3,420'],
          ['2', 'Amazon, 40,000', 'Raytheon, 14,033', 'State of Arizona, 2,020'],
          ['3', 'State of Arizona, 39,733', 'Banner Health, 8,427', 'CoreCivic, 1,980'],
          ['4', 'Walmart, 37,979', 'Tucson Unified School District, 8,125', 'Walmart, 1,720'],
          ['5', 'Arizona State University, 35,754', 'Pima County, 7,295', 'Banner Health, 1,420'],
        ],
      },
      after: [
        'The largest building sites belong to the chip makers. TSMC has one factory running in north Phoenix, expects to start its second in the third quarter of 2027, and broke ground on a fifth in December 2026. Intel is equipping another in Chandler for production by the end of 2028, although it had fewer people here in 2025 than the year before. Amkor is building in Peoria. News from Lucid in Casa Grande has been harder, with about 705 local jobs cut in June 2026.',
        'From January 1, 2027 the minimum wage is $15.65 an hour across the state, $16.00 in Tucson and $18.95 in Flagstaff.',
      ],
      sources: [
        ['Maricopa County financial report, 2025', 'https://www.azauditor.gov/sites/default/files/2025-12/Maricopa%20County%20Annual%20Comprehensive%20Financial%20Report%20June%2030%2C%202025.pdf'],
        ['Pima County, 2025', 'https://www.azauditor.gov/sites/default/files/2026-03/PimaCountyJune30_2025FinancialReport.pdf'],
        ['Pinal County, 2024', 'https://www.azauditor.gov/sites/default/files/2026-01/PinalCountyJune30_2024AnnualFinancialComprehensiveReport.pdf'],
        ['Evertiq on TSMC, December 7, 2026', 'https://evertiq.com/news/2026-12-07-tsmc-breaks-ground-on-fifth-arizona-fab-unveils-south-campus'],
        ['KTAR on Intel', 'https://ktar.com/arizona-business/intel-chandler-fab-62-chip-factory-2028'],
        ['Tucson minimum wage', 'https://www.tucsonaz.gov/Departments/Business-Services-Department/Tucson-Minimum-Wage-Act'],
      ],
    },
    {
      id: 'licenses',
      nav: 'Professional licenses',
      heading: 'Bringing a professional license with you',
      body: [
        'Arizona will license a new resident on the strength of a license from another state, across most regulated trades and professions. You need to have held it for at least a year at the same level of practice, to be in good standing everywhere you have been licensed, and to have met that state’s own education and exam rules. The board can ask you to pass an exam on Arizona law.',
        'It is still an application, with a fee and a wait, and the license you receive is good only in Arizona. Write to the board as soon as you have decided to move, because the date it answers may be the date you can start work.',
      ],
      sources: [['A.R.S. 32-4302', LAW + '32/04302.htm']],
    },
    {
      id: 'schools',
      nav: 'Enrolling in school',
      heading: 'Enrolling a child in school',
      body: [
        'Your address puts you in a district, and in much of the Valley it puts you in two, because elementary and high schools are often run separately. Our [community pages](/explore) name the districts for each city and ZIP code. You will need proof of the child’s age, proof that you live in Arizona and a vaccination record. Exemptions from vaccination exist for medical and personal reasons.',
        'You are not held to the school down the street. Every district must have an open enrollment policy and must post how many places it has, by grade, at least every twelve weeks. Children who live in the district are placed first, and the rest are chosen fairly, often by lottery. You will generally do the driving yourself.',
        'Charter schools are public, charge no tuition and take children from anywhere in the state, with a lottery when they are full. Arizona also has Empowerment Scholarship Accounts, which pay a family 90 percent of what the state would have spent on the child at a charter school. The money can go toward private school or teaching at home. A child on an account may not be enrolled in a public school at the same time.',
        'For grades and results, the state publishes a report on every public school. We link to it from our district pages and leave the judgment to you.',
      ],
      sources: [
        ['A.R.S. 15-821 on ages', LAW + '15/00821.htm'],
        ['A.R.S. 15-816.01 on open enrollment', LAW + '15/00816-01.htm'],
        ['A.R.S. 15-184 on charter schools', LAW + '15/00184.htm'],
        ['A.R.S. 15-2402 on scholarship accounts', LAW + '15/02402.htm'],
        ['State immunization requirements', 'https://www.azdhs.gov/documents/preparedness/epidemiology-disease-control/immunization/school-childcare/school-immunization-requirements.pdf'],
      ],
    },
    {
      id: 'university',
      nav: 'University tuition',
      heading: 'A year’s wait for resident tuition',
      body: [
        'At the University of Arizona an undergraduate pays $12,168 in tuition as a resident and $42,600 as a nonresident in the 2026 to 2027 year. To be counted as a resident a student normally has to have lived here for twelve months without a break before classes begin, with the paperwork to show that the move was meant to last. Coming mainly to study does not count.',
        'There are exceptions, among them a parent who already lives here and can claim the student, some transfers by an employer, and military families. If you have a child in the last two years of high school, the date you move could be worth $30,000 a year.',
      ],
      sources: [
        ['University of Arizona tuition, 2026 to 2027', 'https://bursar.arizona.edu/sites/default/files/tuition_chart_fy_27.pdf'],
        ['Arizona Board of Regents, residency', 'https://azregents.edu/policy-article/article-b-residency-classification-for-tuition-purposes/'],
      ],
    },
    {
      id: 'hospitals',
      nav: 'Hospitals',
      heading: 'Hospitals and trauma centers',
      body: [
        'A Level I trauma center can treat the most serious injuries at any hour. The state lists these for our three counties. Pinal County has none, which is worth knowing if you are looking at the far side of it, though it does have hospitals in Casa Grande, San Tan Valley, Florence and Maricopa.',
      ],
      table: {
        caption: 'Level I trauma centers, state list of November 20, 2026',
        columns: ['City', 'Hospitals'],
        rows: [
          ['Phoenix', 'Banner University Medical Center, HonorHealth Deer Valley, HonorHealth John C. Lincoln, St. Joseph’s, Valleywise Health, Phoenix Children’s for children'],
          ['Scottsdale', 'HonorHealth Scottsdale Osborn'],
          ['Mesa', 'Banner Desert'],
          ['Chandler', 'Chandler Regional'],
          ['Glendale', 'Banner Thunderbird'],
          ['Goodyear', 'Abrazo West'],
          ['Tucson', 'Banner University Medical Center, Carondelet St. Joseph’s'],
        ],
      },
      after: ['The Mayo Clinic has a hospital in north Phoenix. Veterans have a main medical center on Indian School Road in Phoenix and another on South Sixth Avenue in Tucson, with clinics in Gilbert, Mesa, Scottsdale, Surprise, Casa Grande and Green Valley.'],
      sources: [
        ['Arizona Department of Health Services', 'https://www.azdhs.gov/documents/preparedness/emergency-medical-services-trauma-system/trauma/az-designated-trauma-centers.pdf'],
        ['VA Phoenix', 'https://www.va.gov/phoenix-health-care/locations/'],
        ['VA Southern Arizona', 'https://www.va.gov/southern-arizona-health-care/locations/'],
      ],
    },
    {
      id: 'insurance',
      nav: 'Health insurance',
      heading: 'Health insurance when you move',
      body: [
        'Arizona uses HealthCare.gov. Moving to a new ZIP code or county can open a special enrollment period, generally 60 days from the move, as long as you had coverage shortly before it. Open enrollment for 2027 has been extended to January 31.',
        'If you have a Medicare Advantage plan or a separate drug plan, tell the plan before you go. You can change from the month before you move until two full months after. Do nothing, and when an Advantage plan drops you for leaving its area you will be returned to Original Medicare. The state’s Medicaid program is called AHCCCS, pronounced access, and applications go through Health-e-Arizona Plus.',
      ],
      sources: [
        ['HealthCare.gov, special enrollment', 'https://www.healthcare.gov/coverage-outside-open-enrollment/special-enrollment-period/'],
        ['Medicare.gov, special enrollment', 'https://www.medicare.gov/basics/get-started-with-medicare/get-more-coverage/joining-a-plan/special-enrollment-periods'],
        ['AHCCCS', 'https://www.azahcccs.gov/'],
      ],
    },
  ],
  closing: {
    title: 'Starting a job here?',
    ask: 'Tell us where the job is and when it starts, and we will tell you which towns put you within a sensible drive of it.',
  },
};

const firstYear: Chapter = {
  slug: 'your-first-year',
  name: 'Your first year',
  title: 'Your first year in Arizona',
  tagline: 'A dated plan from four months before the move to your first tax return',
  description: 'A free moving planner for Arizona with dates you can add to your calendar, plus the rules on driver licenses, car registration, emissions tests, voting, jury duty and bringing pets.',
  photo: 'saltriver',
  card: 'A dated plan you can save, with licenses, cars, pets and voting explained',
  lead: 'There is a good order in which to do all this, and most of the trouble people have comes from two or three things done late. Put in the date you expect to move and the plan below will work out the rest. It stays on your own device, and we never see it.',
  facts: [
    ['Grace period for your license and plates', 'None'],
    ['Cost of a driver license, by age', '$10 to $25'],
    ['Last day to register to vote', '29 days before'],
  ],
  parts: [
    {
      id: 'plan',
      nav: 'Your plan',
      heading: 'Your moving plan',
      body: [],
      tool: 'plan',
      sources: [['The sections below and the other chapters give the source for each step', '']],
    },
    {
      id: 'resident',
      nav: 'When you become a resident',
      heading: 'The day you become a resident',
      body: [
        'You will read elsewhere that newcomers have ten days, or thirty, or sixty, to change their license and plates. We read 25 other Arizona moving guides in December 2026, and six of them gave a deadline that does not exist. The state’s position is that you do both as soon as you become a resident. What the law spells out is when that happens, and any one of these is enough.',
      ],
      table: {
        caption: 'What makes you a resident for your car and license',
        columns: ['What you do', 'How the law sees it'],
        rows: [
          ['Take a job or run a business here', 'You are a resident, apart from some seasonal work of up to three months'],
          ['Put a child in public school without paying nonresident tuition', 'You are a resident'],
          ['Register to vote here', 'You are a resident'],
          ['Claim residency to get resident tuition or a resident license', 'You are a resident'],
          ['Spend seven months or more here in a calendar year', 'You are a resident, even if your main home is elsewhere'],
          ['Study here with seven or more credit hours, from another state', 'You are not a resident, even with a job'],
        ],
      },
      after: ['Knowingly leaving a car unregistered can cost $300, and a court may not waive it because you registered later. If you spend winters here and summers elsewhere, count the months.'],
      sources: [
        ['A.R.S. 28-2001', LAW + '28/02001.htm'],
        ['A.R.S. 28-2533 on penalties', LAW + '28/02533.htm'],
        ['ADOT, new to Arizona', 'https://azdot.gov/mvd/services/driver-license-ID/new-to-arizona'],
      ],
    },
    {
      id: 'license-car',
      nav: 'License and car',
      heading: 'One trip for the license and the car',
      body: [
        'Bring your current license, proof of who you are, your Social Security number, two papers showing your Arizona address, and the title, registration and plates for the car. Ask for the Travel ID, which costs $25 and is the version you can use at an airport. An ordinary license costs $25 if you are under 40, falling by steps to $10 from the age of 50, and lasts until your 65th birthday.',
        'If you live around Phoenix or Tucson, take the car for its emissions test first. The test costs about $16. Cars in their first five registration years are exempt, and so are motorcycles and electric cars, while hybrids must be tested. What you pay to register the car depends mostly on its price when new, and our [calculator](/moving-to-arizona/what-it-costs#car-tax) will give you an idea.',
        'Arizona plates go on the back of the car only, and they belong to you, so they stay with you when you sell it. After the first visit, most of your business with the Motor Vehicle Division can be done on its website, AZ MVD Now.',
      ],
      sources: [
        ['ADOT, Arizona Travel ID', 'https://azdot.gov/mvd/services/driver-services/arizona-travel-id'],
        ['A.R.S. 28-3002 on license fees', LAW + '28/03002.htm'],
        ['A.R.S. 49-542 on emissions tests', LAW + '49/00542.htm'],
        ['State emissions program', 'https://www.myazcar.com/testing-info-and-fees'],
      ],
    },
    {
      id: 'pets',
      nav: 'Pets and plants',
      heading: 'Dogs, cats, houseplants and the lemon tree',
      body: [
        'A dog or cat needs a certificate from a veterinarian showing a current rabies vaccination if it is more than three months old. Once a dog has been here for thirty days it needs a county license. That costs $22 a year in Maricopa County, $20 in Pima and $15 in Pinal if the dog is spayed or neutered, and more if it isn’t.',
        'Look at the state agriculture department’s map before you travel with animals in the south. The New World screwworm, a fly whose larvae attack livestock and pets, was found in Cochise County in October 2026, and by late November there were control zones that included the Tucson area. Pets leaving a zone need treatment first.',
        'Citrus trees may not be brought in without certification, because the state is protecting its own groves from disease. Ordinary houseplants in commercial potting mix are welcome if they are free of pests. Leave the firewood behind.',
      ],
      sources: [
        ['Arizona Administrative Code, R3-2-616', 'https://apps.azsos.gov/public_services/Title_03/3-02.pdf'],
        ['Arizona Department of Agriculture, screwworm zones', 'https://agriculture.az.gov/new-world-screwworm-nws-movement-guide'],
        ['Maricopa County dog licenses', 'https://www.maricopa.gov/226/Dog-License'],
        ['Pima County', 'https://www.pima.gov/2579/Pet-Licensing'],
        ['Pinal County', 'https://pinal.docupet.com/en_US/licensing'],
      ],
    },
    {
      id: 'voting',
      nav: 'Voting and jury duty',
      heading: 'Voting, and the jury letter',
      body: [
        'You can register online through the Motor Vehicle Division’s site or by mail to the county recorder. You will need proof that you are a citizen and proof of where you live, and a valid Arizona license takes care of the address. Registration closes 29 days before an election.',
        'Registering to vote or getting a license also puts your name in the jury pool. Jurors are paid $12 a day and mileage, and people of 75 or older may ask to be excused. If you are here for only part of the year, Maricopa County lets you ask for a postponement of 60 or 90 days.',
      ],
      sources: [
        ['A.R.S. 16-120', LAW + '16/00120.htm'],
        ['State voter registration form', 'https://azsos.gov/sites/default/files/docs/AZ-State-Voter-Registration-Form-Dec2025-fillable.pdf'],
        ['Maricopa County Superior Court, jury service', 'https://superiorcourt.maricopa.gov/jury/'],
      ],
    },
    {
      id: 'movers',
      nav: 'Hiring a mover',
      heading: 'Hiring a mover, and picking the month',
      body: [
        'October through April is the kind half of the year for moving here. It avoids the heat and also the busiest season for movers, which runs from May to September. If you must come in summer, book the crew for first light, have the electricity turned on the day before, and keep medicine, candles and electronics out of the truck.',
        'Get estimates in writing, and ask each company whether its own trucks will do the job. A broker takes your booking and sells it to a carrier you have never spoken to, which is legal but worth knowing. Any company that crosses state lines has a federal number, and you can look up its record before you pay a deposit.',
      ],
      sources: [
        ['Federal Motor Carrier Safety Administration, Protect Your Move', 'https://www.fmcsa.dot.gov/protect-your-move'],
        NORMALS,
      ],
    },
  ],
  closing: {
    title: 'Is there something the plan leaves out?',
    ask: 'Every move has one odd detail. Tell us yours and we will help you work out where it belongs.',
  },
};

const heatAndWater: Chapter = {
  slug: 'heat-and-water',
  name: 'Heat and water',
  title: 'Heat, storms and water',
  tagline: 'What summer is like, and where the water comes from',
  description: 'Month by month temperatures for Phoenix, Tucson, Casa Grande, Prescott and Flagstaff, the monsoon, dust storms, scorpions, valley fever, and an honest account of Arizona’s water supply in 2027.',
  photo: 'lightning',
  card: 'A year of temperatures, the monsoon, and an honest account of the water supply',
  lead: 'These are the two questions we would ask before moving to a desert. The heat is real, it lasts about four months, and people organize their lives around it. The water supply is under more strain than it was ten years ago, and how much that matters to you depends a great deal on which house you buy.',
  facts: [
    ['Phoenix days at 100 degrees, on average', '111 a year'],
    ['The first one, on average', 'May 2'],
    ['The last one, on average', 'October 5'],
  ],
  parts: [
    {
      id: 'year',
      nav: 'The year in temperatures',
      heading: 'A year of highs and lows',
      body: ['Each bar runs from the average low at night to the average high in the afternoon. The number to watch in summer is the lower one, because a night that stays around 85 degrees gives neither you nor the house a rest.'],
      tool: 'climate',
      after: ['Recent years have been hotter than the averages. Phoenix had 143 days at 100 degrees in 2024, when 70 of them reached 110, and 122 in 2025. By the middle of December 2026 the count for the year was 131.'],
      sources: [
        NORMALS,
        ['National Weather Service, Phoenix extremes', 'https://www.weather.gov/psr/ExtremeTemps'],
        ['National Weather Service, 2025 in review', 'https://www.weather.gov/psr/YearinReview2025'],
      ],
    },
    {
      id: 'summer',
      nav: 'Getting through summer',
      heading: 'How people live with the heat',
      body: [
        'They get up early. Walks, yard work and dog walks are finished soon after sunrise, errands are strung together from one shaded parking space to the next, and the pool is for the evening. On days with an extreme heat warning Phoenix closes the steep trails on Camelback Mountain and Piestewa Peak, along with several on South Mountain, from 8 in the morning until 5 in the afternoon.',
        'The house needs some attention too. Have the air conditioner serviced in spring, before the first hot week fills every repair company’s calendar. Car batteries last about three years in hot states, so have yours tested once it is two years old, and check the tires monthly.',
        'Gardens run on a different calendar here. Fall is the time to plant, October is when people sow winter grass, and many vegetables and young plants want shade cloth once it reaches 95 degrees. Frost does happen: Phoenix rarely freezes, Tucson has about twelve freezing nights a year and Casa Grande about seventeen.',
      ],
      sources: [
        ['City of Phoenix, trail heat hours', 'https://www.phoenix.gov/administration/departments/parks/activities-facilities/trails/heat-safety.html'],
        ['AAA on batteries', 'https://mwg.aaa.com/news/press-release/may-5-2026'],
        ['University of Arizona Cooperative Extension', 'https://extension.arizona.edu/'],
      ],
    },
    {
      id: 'monsoon',
      nav: 'Storms and dust',
      heading: 'The monsoon, and what to do in a dust storm',
      body: [
        'From the middle of June to the end of September the wind shifts and afternoon storms build over the mountains. Tucson gets more than half of its yearly rain in those months, about 5.7 inches, and Phoenix about 2.4. The storms are local and sudden. A dry wash can run deep within minutes, and driving into one is how people are swept away.',
        'Dust arrives ahead of the rain as a wall. If you are driving, slow down and get completely off the pavement before it reaches you. Then turn off every light, including the hazard flashers, set the parking brake and take your foot off the pedal, so that nobody behind you follows your tail lights off the road. Interstate 10 between Eloy and Picacho Peak is the stretch to be most careful on, and has sensors and signs that can lower the speed limit.',
      ],
      sources: [
        ['Pull Aside, Stay Alive', 'https://pullasidestayalive.org/'],
        ['ADOT dust detection zone', 'https://azdot.gov/node/8583'],
        NORMALS,
      ],
    },
    {
      id: 'creatures',
      nav: 'Scorpions and valley fever',
      heading: 'Scorpions, snakes and valley fever',
      body: [
        'Of Arizona’s scorpions only the bark scorpion is medically dangerous, and most healthy adults recover from a sting at home. A small child is a different matter: call 911 or Poison Help at 1-800-222-1222 straight away. Door sweeps, sealed gaps and plants trimmed back from the walls keep most of them outside. Rattlesnakes are active from about April through October, and nearly always leave you alone if you do the same.',
        'Valley fever deserves more attention than it gets. It is an infection caught by breathing in spores from the soil, it does not pass between people, and most who have it never notice. Arizona counted 14,763 cases in 2024, and 93 percent of them were in Maricopa, Pinal and Pima counties. If you have a cough, fatigue or aching joints that last more than a week, tell the doctor that you live in Arizona and ask about a test.',
      ],
      sources: [
        ['University of Arizona Cooperative Extension on scorpions', 'https://extension.arizona.edu/sites/extension.arizona.edu/files/pubs/az1768-2018.pdf'],
        ['University of Arizona Health Sciences on snakes', 'https://healthsciences.arizona.edu/news/blog/stay-safe-during-snakebite-season'],
        ['Arizona Department of Health Services, valley fever 2024', 'https://www.azdhs.gov/documents/preparedness/epidemiology-disease-control/valley-fever/reports/valley-fever-2024.pdf'],
      ],
    },
    {
      id: 'water',
      nav: 'Is there enough water?',
      heading: 'Is there enough water?',
      body: [
        'For a household on Phoenix’s city water, nothing has changed at the tap so far. The city gets about 58 percent of its water from the Salt and Verde rivers, 40 percent from the Colorado and 2 percent from wells, and in August 2026 it said there were no mandatory limits on households. It has also been preparing a second stage of drought measures that could start in early 2027 with a surcharge on heavy use. Tucson has been storing water underground for years and has begun to draw on it.',
        'The Colorado is the part under strain. In August 2026 the federal government set the rules for the next two years, which take 1.25 million acre-feet a year from Arizona, California and Nevada. Arizona’s part would be 760,000 if the three states carry out the agreement they have been working on, compared with 512,000 in 2026. The agency that runs Arizona’s canal has gone to court over the longer plan. Cities, farms and tribes will share the cut unevenly, and the details were not settled when we checked.',
        'You may be told that every house in Arizona has a hundred-year water supply. The law behind that saying covers new subdivisions in the state’s managed areas, whose developers must show a century’s supply before they sell lots. It says nothing about a house on its own well. In 2023 the state found that the groundwater beneath the Phoenix area falls short of what a century will ask of it, and stopped approving new subdivisions that would rely on it. Two court rulings in 2026 went against the state’s rules and are being appealed. Approvals already given still stand.',
      ],
      sources: [
        ['City of Phoenix, August 21, 2026', 'https://www.phoenix.gov/newsroom/water-services-news/phoenix-calls-for-new-federal-funds--basin-wide-action-following.html'],
        ['Bureau of Reclamation, August 21, 2026', 'https://www.usbr.gov/newsroom/news-release/5392'],
        ['Central Arizona Project on the 2026 shortage', 'https://www.cap-az.com/colorado-river-shortage/'],
        ['Arizona Department of Water Resources, Phoenix groundwater', 'https://www.azwater.gov/phoenix-ama-groundwater-supply-updates'],
        ['Arizona Capitol Times, June 9, 2026', 'https://azcapitoltimes.com/news/2026/06/09/water-rule-washed-out-judge-voids-state-agencys-water-demands-for-developers/'],
        ['AZ Luminaria on Tucson, November 23, 2026', 'https://azluminaria.org/2026/11/23/for-the-first-time-in-years-tucson-dips-into-its-colorado-river-savings/'],
      ],
    },
    {
      id: 'water-address',
      nav: 'Water at one address',
      heading: 'What it means for the house you want',
      body: [
        'Start by finding out who delivers the water. The state has a [map of water systems](https://azwatermaps.azwater.gov/cws), and the seller can show you a bill. A city or a large water company with several sources is the simplest answer. Some suburbs rely more on groundwater than others, and it is fair to ask the provider what its mix is.',
        'A private well, a well shared with neighbors or water brought by truck needs more thought. At Rio Verde Foothills, outside Scottsdale, homeowners who depended on hauled water lost their usual supply on January 1, 2023, when the city stopped selling to the haulers. A permanent filling station opened three years later, and the water still comes by truck. Hauled water should appear on the seller’s written disclosure, so look for that line and ask about it.',
      ],
      sources: [
        ['Arizona Department of Water Resources', 'https://www.azwater.gov/cws'],
        ['KTAR on Rio Verde Foothills, January 14, 2026', 'https://ktar.com/arizona-water-news/rio-verde-foothills-epcor/5806177/'],
      ],
    },
  ],
  closing: {
    title: 'Worried about one particular house?',
    ask: 'Give us the address and we will help you find out where its water comes from before you make an offer.',
  },
};

export const CHAPTERS: Chapter[] = [whereToLive, whatItCosts, buyingAHome, workSchoolsHealth, firstYear, heatAndWater];

export function getChapter(slug: string | undefined): Chapter | undefined {
  return CHAPTERS.find((chapter) => chapter.slug === slug);
}

/** Things other guides told readers in December 2026, and what the source says. */
export const COMMON_ERRORS: { claim: string; answer: string; link: [string, string] }[] = [
  { claim: 'You have 10, 15, 30 or 60 days to change your license and plates', answer: 'There is no grace period. The state expects both as soon as you count as a resident, and taking a job here is enough. Six of the guides had this wrong.', link: ['When you become a resident', '/moving-to-arizona/your-first-year#resident'] },
  { claim: 'The first year’s tax on a $40,000 car is about $240', answer: 'The formula in the statute comes to $672, before the smaller fees for the title and registration.', link: ['Work out yours', '/moving-to-arizona/what-it-costs#car-tax'] },
  { claim: 'Expect to pay a deposit of two months’ rent', answer: 'A landlord may not demand more than one and a half months, and that includes rent paid in advance.', link: ['Renting first', '/moving-to-arizona/where-to-live#renting'] },
  { claim: 'Arizona has no state income tax', answer: 'It has one, at a flat 2.5 percent. Social Security and military retirement pay are left out of it.', link: ['Income tax and pensions', '/moving-to-arizona/what-it-costs#income-tax'] },
  { claim: 'Nothing about the 2027 water cuts', answer: 'We found no guide that mentioned the federal decision of August 2026, which sets the Colorado River cuts for 2027 and 2028.', link: ['Is there enough water?', '/moving-to-arizona/heat-and-water#water'] },
];

export const DATES_AHEAD: GuideTable = {
  caption: 'Changes to expect after December 2026',
  columns: ['Date', 'What changes', 'Who it touches'],
  rows: [
    ['January 1, 2027', 'APS electric rates rise about 9.65 percent', 'Homes served by APS'],
    ['January 1, 2027', 'Minimum wage goes to $15.65, and to $16.00 in Tucson', 'Hourly workers'],
    ['January 1, 2027', 'Deeper Colorado River cuts begin', 'Cities, farms and tribes on the canal'],
    ['January 31, 2027', 'Open enrollment closes on HealthCare.gov', 'Anybody buying their own insurance'],
    ['By April 2027', 'A decision on a Southwest Gas increase of about $5 a month', 'Homes with gas'],
    ['Early summer 2027', 'Loop 101 widening finishes between 75th Avenue and I-17', 'Drivers in the northwest Valley'],
    ['October 1, 2027', 'New federal benchmark rents, and the first half of the property tax bill', 'Renters and owners'],
  ],
};
