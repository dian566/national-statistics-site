// Nusantara Stats — the data behind the site.
// Every figure below is a published official figure. One consistent source is
// used per series; the source and year of every figure are shown on the About
// page and in the footnotes of the page that shows it.
// Sources: BPS (Statistics Indonesia, bps.go.id), World Bank World Development
// Indicators (WDI), OECD Economic Surveys: Indonesia 2024.

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

// Population of Indonesia, millions (World Bank WDI, 2024 vintage).
export const POPULATION = {
  label: 'Population',
  unit: 'million people',
  source: 'World Bank, World Development Indicators',
  values: { 2019: 269.6, 2020: 271.7, 2021: 274.0, 2022: 275.8, 2023: 277.5, 2024: 283.5 },
};

// Real GDP growth, % year on year (BPS).
export const GDP_GROWTH = {
  label: 'Real GDP growth',
  unit: '% year on year',
  source: 'BPS (Statistics Indonesia)',
  values: { 2019: 5.02, 2020: -2.07, 2021: 3.7, 2022: 5.31, 2023: 5.05, 2024: 5.03 },
};

// Nominal GDP, Rp trillion, current prices (BPS).
export const GDP_NOMINAL = {
  label: 'Nominal GDP',
  unit: 'Rp trillion',
  source: 'BPS (Statistics Indonesia)',
  values: { 2019: 15833, 2020: 15434, 2021: 16977, 2022: 19588, 2023: 20892, 2024: 22139 },
};

// Open unemployment rate, % of labour force, August survey (BPS).
export const UNEMPLOYMENT = {
  label: 'Open unemployment rate',
  unit: '% of labour force',
  source: 'BPS (Statistics Indonesia), August survey',
  values: { 2019: 5.28, 2020: 7.07, 2021: 6.49, 2022: 5.86, 2023: 5.32, 2024: 4.91 },
};

// Poverty headcount, % of population, September survey (BPS).
export const POVERTY = {
  label: 'Poverty rate',
  unit: '% of population',
  source: 'BPS (Statistics Indonesia), September survey',
  values: { 2019: 9.22, 2020: 9.78, 2021: 9.71, 2022: 9.54, 2023: 9.36, 2024: 8.57 },
};

// Human Development Index (BPS).
export const HDI = {
  label: 'Human Development Index',
  unit: 'index (0–100)',
  source: 'BPS (Statistics Indonesia)',
  values: { 2019: 71.92, 2020: 71.94, 2021: 72.29, 2022: 72.91, 2023: 74.39, 2024: 75.02 },
};

// Consumer price inflation, % year on year, December (BPS).
export const INFLATION = {
  label: 'Consumer price inflation',
  unit: '% year on year',
  source: 'BPS (Statistics Indonesia)',
  values: { 2019: 2.72, 2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57 },
};

// Share of national GDP by island group, 2024, % (BPS).
export const ISLAND_GDP_SHARE = [
  { island: 'Java', share: 57.02 },
  { island: 'Sumatra', share: 22.12 },
  { island: 'Kalimantan', share: 8.24 },
  { island: 'Sulawesi', share: 7.12 },
  { island: 'Bali & Nusa Tenggara', share: 2.81 },
  { island: 'Maluku & Papua', share: 2.69 },
];

// Age structure of the population, 2024, % (World Bank WDI).
export const AGE_STRUCTURE = [
  { group: '0–14 years', share: 24.6 },
  { group: '15–64 years', share: 68.1 },
  { group: '65+ years', share: 7.3 },
];

// Provinces by population, 2024. Population in millions (BPS mid-year estimates);
// density is people per km² (BPS). Sorted by population, largest first.
export const PROVINCES = [
  { name: 'West Java', pop: 49.9, density: 1413, island: 'Java' },
  { name: 'East Java', pop: 41.8, density: 873, island: 'Java' },
  { name: 'Central Java', pop: 37.9, density: 1159, island: 'Java' },
  { name: 'North Sumatra', pop: 15.6, density: 214, island: 'Sumatra' },
  { name: 'Banten', pop: 12.4, density: 1287, island: 'Java' },
  { name: 'Jakarta', pop: 10.6, density: 16000, island: 'Java' },
  { name: 'South Sulawesi', pop: 9.3, density: 199, island: 'Sulawesi' },
  { name: 'Lampung', pop: 9.0, density: 261, island: 'Sumatra' },
  { name: 'South Sumatra', pop: 9.0, density: 98, island: 'Sumatra' },
  { name: 'Riau', pop: 6.6, density: 76, island: 'Sumatra' },
  { name: 'West Sumatra', pop: 5.8, density: 138, island: 'Sumatra' },
  { name: 'West Kalimantan', pop: 5.8, density: 39, island: 'Kalimantan' },
  { name: 'East Kalimantan', pop: 3.9, density: 30, island: 'Kalimantan' },
  { name: 'Bali', pop: 4.3, density: 746, island: 'Bali & Nusa Tenggara' },
  { name: 'Aceh', pop: 5.4, density: 93, island: 'Sumatra' },
];

// Key facts for the year in focus (2024 unless noted).
export const FACTS_2024 = {
  population: { value: '283.5m', note: 'people, 2024 · World Bank WDI' },
  gdp: { value: 'Rp22,139tn', note: 'nominal GDP, 2024 · BPS' },
  gdpUsd: { value: 'US$1,396bn', note: 'nominal GDP in dollars, 2024 · BPS' },
  gdpPerCapita: { value: 'US$4,925', note: 'GDP per capita, 2024 · BPS' },
  growth: { value: '5.03%', note: 'real GDP growth, 2024 · BPS' },
  unemployment: { value: '4.91%', note: 'open unemployment, Aug 2024 · BPS' },
  poverty: { value: '8.57%', note: '24.06 million people, Sep 2024 · BPS' },
  povertyPeople: { value: '24.06m', note: 'people below the poverty line, Sep 2024 · BPS' },
  hdi: { value: '75.02', note: 'Human Development Index, 2024 · BPS' },
  inflation: { value: '1.57%', note: 'CPI inflation, Dec 2024 yoy · BPS' },
  labourForce: { value: '152.1m', note: 'labour force, Aug 2024 · BPS' },
  employed: { value: '144.9m', note: 'people employed, Aug 2024 · BPS' },
  participation: { value: '70.63%', note: 'labour force participation, Aug 2024 · BPS' },
  lifeExpectancy: { value: '74.1 yrs', note: 'life expectancy at birth, 2024 · BPS' },
  schooling: { value: '9.0 yrs', note: 'mean years of schooling, 2024 · BPS' },
  expectedSchooling: { value: '14.0 yrs', note: 'expected years of schooling, 2024 · BPS' },
  literacy: { value: '96.4%', note: 'adult literacy rate, 2023 · BPS' },
  fertility: { value: '2.1', note: 'total fertility rate, 2023 · World Bank WDI' },
  urban: { value: '58.8%', note: 'urban share of population, 2024 · World Bank WDI' },
  landArea: { value: '1,892,555 km²', note: 'land area · BPS, 2023' },
  density: { value: '149/km²', note: 'population density, 2024 · World Bank WDI' },
  gini: { value: '0.379', note: 'Gini ratio, 2024 · BPS' },
};

// Indicator catalogue used by the search box on the Overview page.
export const INDICATORS = [
  { name: 'Population', value: '283.5 million', year: 2024, source: 'World Bank WDI', route: '#/population' },
  { name: 'Real GDP growth', value: '5.03%', year: 2024, source: 'BPS', route: '#/economy' },
  { name: 'Nominal GDP', value: 'Rp22,139 trillion', year: 2024, source: 'BPS', route: '#/economy' },
  { name: 'GDP per capita', value: 'US$4,925', year: 2024, source: 'BPS', route: '#/economy' },
  { name: 'Open unemployment rate', value: '4.91%', year: 2024, source: 'BPS', route: '#/employment' },
  { name: 'Labour force', value: '152.1 million', year: 2024, source: 'BPS', route: '#/employment' },
  { name: 'Poverty rate', value: '8.57%', year: 2024, source: 'BPS', route: '#/prices' },
  { name: 'Human Development Index', value: '75.02', year: 2024, source: 'BPS', route: '#/health' },
  { name: 'Life expectancy', value: '74.1 years', year: 2024, source: 'BPS', route: '#/health' },
  { name: 'Mean years of schooling', value: '9.0 years', year: 2024, source: 'BPS', route: '#/education' },
  { name: 'Adult literacy rate', value: '96.4%', year: 2023, source: 'BPS', route: '#/education' },
  { name: 'Consumer price inflation', value: '1.57%', year: 2024, source: 'BPS', route: '#/prices' },
  { name: 'Gini ratio', value: '0.379', year: 2024, source: 'BPS', route: '#/prices' },
  { name: 'Urban population share', value: '58.8%', year: 2024, source: 'World Bank WDI', route: '#/population' },
  { name: 'Total fertility rate', value: '2.1', year: 2023, source: 'World Bank WDI', route: '#/population' },
];
