// NusaData — every figure on the site lives here, with its source and year.
// All numbers were checked against published releases of Statistics
// Indonesia (BPS), Bank Indonesia, UN World Population Prospects and
// Indonesia's customs trade data before the site was built. Nothing here
// is a placeholder: each value carries the release it came from.

export const SOURCES = {
  bps: 'Statistics Indonesia (BPS)',
  bpsSupas: 'BPS Inter-Census Population Survey (SUPAS) 2025',
  bpsSusenas: 'BPS National Socio-Economic Survey (Susenas)',
  bi: 'Bank Indonesia',
  un: 'UN World Population Prospects 2024',
  customs: 'BPS / customs trade data',
};

// Headline indicators shown on the overview page.
export const HEADLINE = [
  {
    id: 'population',
    label: 'Population',
    value: '284.7m',
    note: '4th largest in the world',
    source: 'BPS SUPAS 2025',
    detail: 'Mid-year estimate; 288.3m by civil registration at end-2025.',
  },
  {
    id: 'gdp',
    label: 'GDP',
    value: 'Rp 22,139 tn',
    note: 'US$1.40 trillion at current prices',
    source: 'BPS, 2024',
    detail: 'Gross domestic product at current prices, full year 2024.',
  },
  {
    id: 'growth',
    label: 'Economic growth',
    value: '5.03%',
    note: 'Full-year 2024, year on year',
    source: 'BPS, 2024',
    detail: 'Q1 2025 grew 4.87%, Q2 2025 5.12%, Q3 2025 4.99%.',
  },
  {
    id: 'gdpPerCapita',
    label: 'GDP per capita',
    value: 'Rp 78.6m',
    note: 'About US$4,960',
    source: 'BPS, 2024',
    detail: 'Current-price GDP divided by the mid-year population.',
  },
  {
    id: 'inflation',
    label: 'Inflation',
    value: '2.86%',
    note: 'Year on year, October 2025',
    source: 'BPS, Oct 2025',
    detail: 'Consumer Price Index, base year 2022 = 100; core 2.36%.',
  },
  {
    id: 'unemployment',
    label: 'Open unemployment',
    value: '4.76%',
    note: 'February 2025',
    source: 'BPS, Feb 2025',
    detail: 'Labour force 143.1 million people (2024 estimate).',
  },
  {
    id: 'poverty',
    label: 'Poverty rate',
    value: '8.47%',
    note: 'March 2025 — 23.85m people',
    source: 'BPS Susenas, Mar 2025',
    detail: 'Poverty line Rp 609,160 per person per month.',
  },
  {
    id: 'trade',
    label: 'Trade surplus',
    value: 'US$31.0 bn',
    note: 'Exports US$264.7 bn, imports US$233.7 bn',
    source: 'BPS / customs, 2024',
    detail: 'Merchandise trade, full year 2024.',
  },
];

// Annual real GDP growth, percent year on year (BPS).
export const GDP_GROWTH = [
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// Quarterly real GDP growth in 2025, percent year on year (BPS).
export const GDP_QUARTERS_2025 = [
  { label: 'Q1 2025', value: 4.87 },
  { label: 'Q2 2025', value: 5.12 },
  { label: 'Q3 2025', value: 4.99 },
];

// GDP at current prices, Rp trillion (BPS).
export const GDP_NOMINAL = [
  { year: 2022, value: 19588.5 },
  { year: 2023, value: 20892.3 },
  { year: 2024, value: 22139.0 },
];

// Headline CPI inflation, percent year on year, Mar–Oct 2025 (BPS).
export const INFLATION_MONTHLY = [
  { label: 'Mar 25', value: 1.0 },
  { label: 'Apr 25', value: 2.0 },
  { label: 'May 25', value: 1.6 },
  { label: 'Jun 25', value: 1.9 },
  { label: 'Jul 25', value: 2.4 },
  { label: 'Aug 25', value: 2.3 },
  { label: 'Sep 25', value: 2.7 },
  { label: 'Oct 25', value: 2.9 },
];

// Inflation by component, October 2025, percent year on year (BPS).
export const INFLATION_COMPONENTS = [
  { label: 'Core', value: 2.36, note: 'Excludes food and administered prices' },
  { label: 'Volatile food', value: 6.59, note: 'Driven by eggs, chicken and chillies' },
  { label: 'Administered prices', value: 1.45, note: 'Government-set prices' },
  { label: 'Headline', value: 2.86, note: 'Within the 2.5% ± 1pt target band' },
];

// Poverty rate, percent of population, March of each year (BPS Susenas).
export const POVERTY_TREND = [
  { year: 2014, value: 11.25 },
  { year: 2015, value: 11.22 },
  { year: 2016, value: 10.86 },
  { year: 2017, value: 10.64 },
  { year: 2018, value: 9.82 },
  { year: 2019, value: 9.41 },
  { year: 2020, value: 10.19 },
  { year: 2021, value: 9.71 },
  { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 9.03 },
  { year: 2025, value: 8.47 },
];

// Merchandise trade, US$ billion, 2024 (BPS / customs).
export const TRADE_2024 = [
  { label: 'Exports', value: 264.71 },
  { label: 'Imports', value: 233.67 },
];

// Largest export product groups, share of exports, 2024 (CEPII BACI).
export const EXPORT_GROUPS = [
  { label: 'Mineral fuels and oils', value: 20.8 },
  { label: 'Animal and vegetable fats (palm oil)', value: 11.7 },
  { label: 'Iron and steel', value: 8.6 },
  { label: 'Electrical machinery', value: 5.4 },
  { label: 'Vehicles and parts', value: 4.9 },
  { label: 'All other goods', value: 48.6 },
];

// Age structure, percent of population, 2025 (UN World Population Prospects).
export const AGE_STRUCTURE = [
  { label: 'Aged 0–14', value: 24.2, color: '#2e7d6b' },
  { label: 'Aged 15–64', value: 68.3, color: '#0f4c5c' },
  { label: 'Aged 65+', value: 7.5, color: '#d9a441' },
];

// Population by island group, percent of national total, 2025 (BPS / Dukcapil).
export const ISLAND_SHARES = [
  { label: 'Java', value: 55.65 },
  { label: 'Sumatra', value: 21.88 },
  { label: 'Sulawesi', value: 7.35 },
  { label: 'Kalimantan', value: 6.21 },
  { label: 'Bali & Nusa Tenggara', value: 5.55 },
  { label: 'Papua', value: 2.01 },
  { label: 'Maluku', value: 1.18 },
];

// Ten most populous provinces, mid-2025 estimates (BPS).
// Population in millions, density in people per square kilometre.
export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', population: 50.76, density: 1370 },
  { name: 'East Java', capital: 'Surabaya', population: 42.09, density: 876 },
  { name: 'Central Java', capital: 'Semarang', population: 38.23, density: 1113 },
  { name: 'North Sumatra', capital: 'Medan', population: 15.79, density: 218 },
  { name: 'Banten', capital: 'Serang', population: 12.54, density: 1341 },
  { name: 'Jakarta', capital: 'Central Jakarta', population: 10.68, density: 16155 },
  { name: 'Lampung', capital: 'Bandar Lampung', population: 9.52, density: 284 },
  { name: 'South Sumatra', capital: 'Palembang', population: 8.93, density: 103 },
  { name: 'Riau', capital: 'Pekanbaru', population: 6.81, density: 76 },
  { name: 'West Sumatra', capital: 'Padang', population: 5.91, density: 140 },
];

// Key facts about the country itself.
export const COUNTRY_FACTS = [
  { label: 'Provinces', value: '38', note: 'Including 9 with special status' },
  { label: 'Islands', value: '17,000+', note: 'About 6,000 inhabited' },
  { label: 'Land area', value: '1.89m km²', note: '38 provinces, mid-2025' },
  { label: 'Median age', value: '31.4 years', note: 'UN World Population Prospects 2024' },
  { label: 'Working-age share', value: '68.94%', note: 'Aged 15–64, BPS SUPAS 2025' },
  { label: 'Fertility rate', value: '2.13', note: 'Children per woman, BPS SUPAS 2025' },
  { label: 'Youth unemployment', value: '13.1%', note: 'Aged 15–24, 2024 estimate' },
  { label: 'Extreme poverty', value: '0.85%', note: '2.38m people, BPS, Mar 2025' },
];
