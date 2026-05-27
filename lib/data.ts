export interface NewsItem {
  id: string;
  headline: string;
  body: string;
  category: string;
  status: string;
  date: string;
  source: string;
  sourceUrl: string;
  stat?: string;
  statLabel?: string;
}

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'household-finance', label: 'Household Finance' },
  { id: 'regional', label: 'Regional' },
  { id: 'policy', label: 'Policy' },
  { id: 'data', label: 'Data & Reports' },
] as const;

export const newsData: NewsItem[] = [
  {
    id: '1',
    headline: 'Nearly half of U.S. households can\'t cover basic necessities in 2024',
    body: 'A new Brookings Institution report finds that 46% of American households did not earn enough to cover necessities like housing, food, and healthcare. The figure has risen 5 percentage points since 2022.',
    category: 'household-finance',
    status: 'new',
    date: 'May 28, 2026',
    source: 'NPR',
    sourceUrl: 'https://www.npr.org/2026/05/28/nx-s1-5836525/affordability-report-brookings-inflation-wages',
    stat: '46%',
    statLabel: 'Households below threshold'
  },
  {
    id: '2',
    headline: 'Wage growth slows despite tight labor market',
    body: 'Average hourly earnings grew 3.9% year-over-year in Q1 2026, down from 4.8% in 2024. Workers in retail and hospitality saw the smallest gains.',
    category: 'household-finance',
    status: 'ongoing',
    date: 'May 25, 2026',
    source: 'Bureau of Labor Statistics',
    sourceUrl: 'https://www.bls.gov/',
    stat: '3.9%',
    statLabel: 'YoY wage growth'
  },
  {
    id: '3',
    headline: 'Rent burden reaches record high in 25 metro areas',
    body: 'More than half of renters in major cities now spend over 30% of income on housing. Phoenix and Miami lead with 63% and 61% cost-burdened households.',
    category: 'regional',
    status: 'critical',
    date: 'May 22, 2026',
    source: 'Joint Center for Housing Studies',
    sourceUrl: 'https://www.jchs.harvard.edu/',
    stat: '52%',
    statLabel: 'Cost-burdened renters'
  },
  {
    id: '4',
    headline: 'Food insecurity rates climb for families with children',
    body: 'USDA reports 14.7% of households with children experienced food insecurity in 2025, up from 12.5% in 2023. The highest rates are in rural counties.',
    category: 'household-finance',
    status: 'alert',
    date: 'May 20, 2026',
    source: 'USDA Economic Research Service',
    sourceUrl: 'https://www.ers.usda.gov/',
    stat: '14.7%',
    statLabel: 'Child food insecurity'
  },
  {
    id: '5',
    headline: 'States expand child tax credits as federal CTC expires',
    body: 'At least 14 states have implemented or expanded their own child tax credits since 2024. California and New York provide up to $1,200 per child for low-income families.',
    category: 'policy',
    status: 'progress',
    date: 'May 18, 2026',
    source: 'National Conference of State Legislatures',
    sourceUrl: 'https://www.ncsl.org/',
    stat: '14',
    statLabel: 'States with CTC'
  },
  {
    id: '6',
    headline: 'Credit card debt surpasses $1.3 trillion nationally',
    body: 'Americans now carry a record $1.32 trillion in credit card debt. Average APR has risen to 24.5%, the highest since the Federal Reserve began tracking.',
    category: 'data',
    status: 'alert',
    date: 'May 15, 2026',
    source: 'Federal Reserve Bank of New York',
    sourceUrl: 'https://www.newyorkfed.org/',
    stat: '$1.32T',
    statLabel: 'Total credit card debt'
  },
  {
    id: '7',
    headline: 'Healthcare costs consume 11.3% of median household income',
    body: 'Premium contributions and out-of-pocket spending now take a larger share of income than a decade ago. Families with employer-sponsored insurance still pay an average $6,800 annually.',
    category: 'household-finance',
    status: 'ongoing',
    date: 'May 12, 2026',
    source: 'Kaiser Family Foundation',
    sourceUrl: 'https://www.kff.org/',
    stat: '11.3%',
    statLabel: 'Income to healthcare'
  },
  {
    id: '8',
    headline: 'Homeownership rate drops for under-35 households',
    body: 'Only 37% of households headed by someone under 35 own a home, down from 42% in 2020. Student debt and high prices are cited as primary barriers.',
    category: 'regional',
    status: 'trending',
    date: 'May 10, 2026',
    source: 'U.S. Census Bureau',
    sourceUrl: 'https://www.census.gov/',
    stat: '37%',
    statLabel: 'Under-35 homeownership'
  },
  {
    id: '9',
    headline: 'Emergency savings shortfall: 33% of adults cannot cover $400 expense',
    body: 'Federal Reserve data shows one-third of adults would struggle to cover an unexpected $400 expense. The share improved slightly from 2023 but remains above pre-pandemic levels.',
    category: 'data',
    status: 'new',
    date: 'May 8, 2026',
    source: 'Federal Reserve',
    sourceUrl: 'https://www.federalreserve.gov/',
    stat: '33%',
    statLabel: 'Could not cover $400'
  },
  {
    id: '10',
    headline: 'Child care costs outpace inflation for fifth straight year',
    body: 'Average child care costs rose 8.2% in 2025, exceeding overall inflation for the fifth year. In many states, infant care costs more than in-state college tuition.',
    category: 'policy',
    status: 'critical',
    date: 'May 5, 2026',
    source: 'Child Care Aware of America',
    sourceUrl: 'https://www.childcareaware.org/',
    stat: '8.2%',
    statLabel: 'Annual increase'
  },
  {
    id: '11',
    headline: 'SNAP benefits adjust to new cost-of-living formula',
    body: 'USDA updated the Thrifty Food Plan, resulting in a 2.8% increase in average SNAP benefits per person. Advocacy groups say the increase is insufficient relative to food price growth.',
    category: 'policy',
    status: 'progress',
    date: 'May 2, 2026',
    source: 'USDA Food and Nutrition Service',
    sourceUrl: 'https://www.fns.usda.gov/',
    stat: '+2.8%',
    statLabel: 'Benefit adjustment'
  },
  {
    id: '12',
    headline: 'Midwest manufacturing wages lag national average',
    body: 'Workers in manufacturing hubs like Detroit, Cleveland, and Milwaukee earn 7-12% less than the national median after adjusting for cost of living. A new study highlights the regional gap.',
    category: 'regional',
    status: 'trending',
    date: 'Apr 28, 2026',
    source: 'Economic Policy Institute',
    sourceUrl: 'https://www.epi.org/',
    stat: '-7 to -12%',
    statLabel: 'Wage gap vs national'
  },
];
// nudge
// adjust
// good enough
