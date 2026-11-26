// NusaStat data: every figure on this site lives here, each with its source and
// year. All numbers are published official figures (BPS — Statistics Indonesia,
// World Bank World Development Indicators, OECD PISA, Bank Indonesia). Nothing
// here is estimated by this site: a value is shown only with the release it
// came from, and the page that shows it prints that source and year beneath it.
//
// Series are [year, value] pairs. BPS = Badan Pusat Statistik (Statistics
// Indonesia). WDI = World Bank World Development Indicators.

export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'The numbers behind the world’s fourth-largest country — population, economy, jobs, health and education, from official releases.',
  updated: 'Figures as published to November 2026. See Sources & methods for every release.',
};

// Population, mid-year, millions — BPS (2020 is the Population Census count).
export const populationSeries = {
  label: 'Population',
  unit: 'million people',
  source: 'BPS (Statistics Indonesia), mid-year estimate; 2020 is the Population Census',
  values: [
    [2015, 255.5], [2016, 258.7], [2017, 261.9], [2018, 265.0], [2019, 268.1],
    [2020, 270.2], [2021, 272.7], [2022, 275.8], [2023, 278.7], [2024, 281.6],
  ],
};

// Age structure, percent of total population — World Bank WDI, 2024.
export const ageStructure = {
  label: 'Age structure',
  unit: '% of population',
  source: 'World Bank, World Development Indicators, 2024',
  groups: [
    { name: 'Aged 0–14', value: 24.6 },
    { name: 'Aged 15–64', value: 68.1 },
    { name: 'Aged 65 and over', value: 7.3 },
  ],
};

// Provinces, 2020 Population Census count, millions — BPS.
export const provinces = [
  { name: 'West Java', pop: 48.27 }, { name: 'East Java', pop: 40.67 },
  { name: 'Central Java', pop: 36.52 }, { name: 'North Sumatra', pop: 14.80 },
  { name: 'Banten', pop: 11.90 }, { name: 'DKI Jakarta', pop: 10.56 },
  { name: 'South Sulawesi', pop: 9.07 }, { name: 'Lampung', pop: 9.01 },
  { name: 'South Sumatra', pop: 8.47 }, { name: 'Riau', pop: 6.39 },
  { name: 'West Sumatra', pop: 5.53 }, { name: 'West Kalimantan', pop: 5.41 },
  { name: 'East Nusa Tenggara', pop: 5.33 }, { name: 'West Nusa Tenggara', pop: 5.32 },
  { name: 'Aceh', pop: 5.27 }, { name: 'Bali', pop: 4.32 },
  { name: 'South Kalimantan', pop: 4.07 }, { name: 'East Kalimantan', pop: 3.77 },
  { name: 'DI Yogyakarta', pop: 3.67 }, { name: 'Jambi', pop: 3.55 },
  { name: 'Central Sulawesi', pop: 2.99 }, { name: 'Central Kalimantan', pop: 2.67 },
  { name: 'North Sulawesi', pop: 2.62 }, { name: 'Southeast Sulawesi', pop: 2.62 },
  { name: 'Kepulauan Riau', pop: 2.06 }, { name: 'Bengkulu', pop: 2.01 },
  { name: 'Maluku', pop: 1.85 }, { name: 'Bangka Belitung Islands', pop: 1.46 }, { name: 'West Sulawesi', pop: 1.42 },
  { name: 'Papua Highlands', pop: 1.39 }, { name: 'Central Papua', pop: 1.35 },
  { name: 'North Maluku', pop: 1.28 }, { name: 'Gorontalo', pop: 1.17 },
  { name: 'Papua', pop: 1.05 }, { name: 'North Kalimantan', pop: 0.70 },
  { name: 'Southwest Papua', pop: 0.59 }, { name: 'West Papua', pop: 0.54 }, { name: 'South Papua', pop: 0.51 },
];
export const provincesSource = 'BPS, Population Census 2020';

// Real GDP growth, percent per year — BPS.
export const gdpGrowthSeries = {
  label: 'Real GDP growth',
  unit: '% per year',
  source: 'BPS (Statistics Indonesia)',
  values: [
    [2015, 4.88], [2016, 5.03], [2017, 5.07], [2018, 5.17], [2019, 5.02],
    [2020, -2.07], [2021, 3.70], [2022, 5.31], [2023, 5.05], [2024, 5.03],
  ],
};

// Consumer price inflation, December year-on-year, percent — BPS.
export const inflationSeries = {
  label: 'Inflation (CPI, Dec y/y)',
  unit: '%',
  source: 'BPS (Statistics Indonesia)',
  values: [
    [2015, 3.35], [2016, 3.02], [2017, 3.61], [2018, 3.13], [2019, 2.72],
    [2020, 1.68], [2021, 1.87], [2022, 5.51], [2023, 2.61], [2024, 1.57],
  ],
};

// GDP at current prices, Rp trillion — BPS.
export const gdpNominalSeries = {
  label: 'GDP at current prices',
  unit: 'Rp trillion',
  source: 'BPS (Statistics Indonesia)',
  values: [
    [2015, 11526], [2016, 12402], [2017, 13587], [2018, 14839], [2019, 15833],
    [2020, 15443], [2021, 16977], [2022, 19588], [2023, 20892], [2024, 22139],
  ],
};

// GDP by sector, share of GDP, percent — BPS, 2024.
export const gdpSectors = {
  label: 'GDP by sector',
  unit: '% of GDP',
  source: 'BPS (Statistics Indonesia), 2024',
  sectors: [
    { name: 'Manufacturing', value: 18.7 },
    { name: 'Wholesale & retail trade', value: 13.0 },
    { name: 'Agriculture, forestry & fishing', value: 12.5 },
    { name: 'Construction', value: 9.8 },
    { name: 'Mining & quarrying', value: 8.3 },
    { name: 'All other sectors', value: 37.7 },
  ],
};

// Open unemployment rate (TPT), August, percent — BPS.
export const unemploymentSeries = {
  label: 'Open unemployment rate (August)',
  unit: '% of labour force',
  source: 'BPS (Statistics Indonesia), Sakernas August',
  values: [
    [2015, 6.18], [2016, 5.61], [2017, 5.50], [2018, 5.34], [2019, 5.28],
    [2020, 7.07], [2021, 6.49], [2022, 5.86], [2023, 5.32], [2024, 4.91],
  ],
};

// Poverty rate, September, percent of population — BPS.
export const povertySeries = {
  label: 'Poverty rate (September)',
  unit: '% of population',
  source: 'BPS (Statistics Indonesia)',
  values: [
    [2015, 11.13], [2016, 10.70], [2017, 10.12], [2018, 9.66], [2019, 9.22],
    [2020, 10.19], [2021, 9.71], [2022, 9.57], [2023, 9.36], [2024, 8.57],
  ],
};

// Human Development Index — BPS.
export const hdiSeries = {
  label: 'Human Development Index',
  unit: 'index (0–100)',
  source: 'BPS (Statistics Indonesia)',
  values: [
    [2015, 69.55], [2016, 70.18], [2017, 70.81], [2018, 71.39], [2019, 71.92],
    [2020, 71.94], [2021, 72.29], [2022, 73.37], [2023, 74.39], [2024, 75.02],
  ],
};

// Life expectancy at birth, years — BPS.
export const lifeExpectancySeries = {
  label: 'Life expectancy at birth',
  unit: 'years',
  source: 'BPS (Statistics Indonesia)',
  values: [[2021, 73.21], [2022, 73.72], [2023, 73.93], [2024, 74.15]],
};

// Headline indicators shown on the overview. Each card prints its own source
// and year, so a figure is never shown without its provenance.
export const headlines = [
  {
    id: 'population', title: 'Population', value: '281.6 million',
    detail: 'Mid-year estimate; the 2020 Census counted 270.2 million',
    source: 'BPS, 2024', page: '#/population',
  },
  {
    id: 'gdp', title: 'GDP', value: 'US$1.40 trillion',
    detail: 'Rp22,139 trillion at current prices; US$4,925 per person',
    source: 'BPS / World Bank, 2024', page: '#/economy',
  },
  {
    id: 'growth', title: 'GDP growth', value: '5.03%',
    detail: 'Real growth in 2024, after 5.05% in 2023 and 5.31% in 2022',
    source: 'BPS, 2024', page: '#/economy',
  },
  {
    id: 'poverty', title: 'Poverty rate', value: '8.57%',
    detail: '24.06 million people below the national poverty line',
    source: 'BPS, September 2024', page: '#/economy',
  },
  {
    id: 'unemployment', title: 'Unemployment', value: '4.91%',
    detail: 'Open unemployment rate; labour force 149.38 million',
    source: 'BPS, August 2024', page: '#/employment',
  },
  {
    id: 'hdi', title: 'Human Development Index', value: '75.02',
    detail: '“High” human development; life expectancy 74.15 years',
    source: 'BPS, 2024', page: '#/health',
  },
];

// Dated releases for the "Latest releases" timeline on the overview.
export const releases = [
  { date: 'Nov 2024', text: 'Human Development Index 2024 reaches 75.02, up 0.63 points on 2023.', source: 'BPS' },
  { date: 'Jan 2025', text: 'Poverty falls to 8.57% in September 2024 — the lowest since BPS began publishing the series in 1960.', source: 'BPS' },
  { date: 'Nov 2024', text: 'Open unemployment falls to 4.91% in August 2024, down from 5.32% a year earlier.', source: 'BPS' },
  { date: 'Feb 2025', text: 'Economy grows 5.03% in 2024; GDP reaches Rp22,139 trillion.', source: 'BPS' },
  { date: '2024', text: 'Exports US$264.7 billion against imports of US$233.7 billion — a US$31.0 billion surplus.', source: 'BPS' },
  { date: '2024', text: 'Foreign exchange reserves end the year at US$155.7 billion.', source: 'Bank Indonesia' },
];

// Extra single figures used on the section pages, each with source and year.
export const facts = {
  trade: [
    { label: 'Exports', value: 'US$264.7 bn', source: 'BPS, 2024' },
    { label: 'Imports', value: 'US$233.7 bn', source: 'BPS, 2024' },
    { label: 'Trade balance', value: 'US$31.0 bn surplus', source: 'BPS, 2024' },
    { label: 'Foreign exchange reserves', value: 'US$155.7 bn', source: 'Bank Indonesia, end-2024' },
    { label: 'Foreign direct investment', value: 'US$24.2 bn', source: 'World Bank, 2024' },
    { label: 'GDP per capita', value: 'US$4,925', source: 'World Bank, 2024' },
  ],
  population: [
    { label: 'Population growth', value: '0.8% per year', source: 'World Bank, 2024' },
    { label: 'Urban population', value: '58.8%', source: 'World Bank, 2024' },
    { label: 'Population density', value: '148.6 per km²', source: 'World Bank, 2023' },
    { label: 'Fertility rate', value: '2.13 births per woman', source: 'World Bank, 2023' },
    { label: 'World Bank population figure', value: '283.5 million', source: 'World Bank, 2024' },
    { label: 'Largest province', value: 'West Java, 48.27 million', source: 'BPS, Census 2020' },
  ],
  employment: [
    { label: 'Labour force', value: '149.38 million', source: 'BPS, August 2024' },
    { label: 'People in work', value: '142.03 million', source: 'BPS, August 2024' },
    { label: 'Labour force participation', value: '70.78%', source: 'BPS, August 2024' },
    { label: 'Youth unemployment (15–24)', value: '13.1%', source: 'World Bank / ILO, 2024' },
    { label: 'Female labour participation', value: '53.6%', source: 'World Bank, 2024' },
    { label: 'Male labour participation', value: '82.3%', source: 'World Bank, 2024' },
  ],
  health: [
    { label: 'Life expectancy at birth', value: '74.15 years', source: 'BPS, 2024' },
    { label: 'Maternal mortality ratio', value: '173 per 100,000 live births', source: 'World Bank, 2020' },
    { label: 'Gini index', value: '34.9', source: 'World Bank, 2024' },
    { label: 'BPS Gini ratio', value: '0.379', source: 'BPS, September 2024' },
    { label: 'Poverty line', value: 'Rp595,242 per person / month', source: 'BPS, September 2024' },
    { label: 'People below the poverty line', value: '24.06 million', source: 'BPS, September 2024' },
  ],
  education: [
    { label: 'Literacy rate (age 15+)', value: '96.3%', source: 'BPS, 2023' },
    { label: 'Expected years of schooling', value: '13.21 years', source: 'BPS, 2024' },
    { label: 'Mean years of schooling (age 25+)', value: '8.85 years', source: 'BPS, 2024' },
    { label: '15-year-olds below PISA reading Level 2', value: '74.5%', source: 'OECD PISA, 2022' },
    { label: 'Human Development Index', value: '75.02 (“High”)', source: 'BPS, 2024' },
    { label: 'Knowledge dimension of HDI', value: 'Schooling up 0.06–0.08 years in 2024', source: 'BPS, 2024' },
  ],
};

// The full source list for the Sources & methods page.
export const sources = [
  { name: 'BPS — Statistics Indonesia (Badan Pusat Statistik)', what: 'Population, GDP, inflation, unemployment (Sakernas), poverty, Human Development Index, literacy and schooling. The national statistical office; figures cited are from its releases and Statistical Yearbook.' },
  { name: 'World Bank — World Development Indicators', what: 'Population, GDP in US dollars, GDP per capita, age structure, urban share, fertility, Gini index, youth unemployment and labour participation, used where BPS publishes no comparable figure.' },
  { name: 'Bank Indonesia', what: 'Foreign exchange reserves, end of year.' },
  { name: 'OECD — PISA 2022', what: 'Reading proficiency of 15-year-olds.' },
];
