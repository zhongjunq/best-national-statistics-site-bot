// NationStat dataset.
//
// Every figure below comes from the World Bank's World Development
// Indicators (WDI), downloaded from api.worldbank.org on 2026-11-28
// (dataset last updated 2026-11-11). Years covered: 2019-2023.
// Indicator codes: population SP.POP.TOTL, GDP (current US$) NY.GDP.MKTP.CD,
// GDP per capita (current US$) NY.GDP.PCAP.CD, life expectancy at birth
// SP.DYN.LE00.IN, GDP growth (annual %) NY.GDP.MKTP.KD.ZG.
//
// Units as stored here: population in millions, GDP in billions of current
// US dollars, GDP per capita in current US dollars, life expectancy in
// years, growth in percent per year. Values are the published figures
// rounded only for display (population / GDP to 2 decimals, GDP per capita
// to whole dollars, life expectancy / growth to 2 decimals). Nothing here
// is estimated or invented; where a series has no value the site says so.

export const YEARS = [2019, 2020, 2021, 2022, 2023];
export const LATEST_YEAR = 2023;

export const INDICATORS = {
  pop: {
    key: 'pop',
    label: 'Population',
    short: 'Population',
    unit: 'million people',
    code: 'SP.POP.TOTL',
    format: 'millions',
    about: 'Total population, midyear estimates (World Bank WDI SP.POP.TOTL).',
  },
  gdp: {
    key: 'gdp',
    label: 'GDP',
    short: 'GDP',
    unit: 'billion current US$',
    code: 'NY.GDP.MKTP.CD',
    format: 'billions',
    about: 'Gross domestic product at purchaser prices, current US dollars (World Bank WDI NY.GDP.MKTP.CD).',
  },
  gdppc: {
    key: 'gdppc',
    label: 'GDP per capita',
    short: 'GDP / person',
    unit: 'current US$',
    code: 'NY.GDP.PCAP.CD',
    format: 'dollars',
    about: 'GDP divided by midyear population, current US dollars (World Bank WDI NY.GDP.PCAP.CD).',
  },
  life: {
    key: 'life',
    label: 'Life expectancy',
    short: 'Life expectancy',
    unit: 'years',
    code: 'SP.DYN.LE00.IN',
    format: 'years',
    about: 'Life expectancy at birth, total (World Bank WDI SP.DYN.LE00.IN).',
  },
  growth: {
    key: 'growth',
    label: 'GDP growth',
    short: 'GDP growth',
    unit: '% per year',
    code: 'NY.GDP.MKTP.KD.ZG',
    format: 'percent',
    about: 'Annual percentage growth of GDP at constant prices (World Bank WDI NY.GDP.MKTP.KD.ZG).',
  },
};

export const INDICATOR_KEYS = ['pop', 'gdp', 'gdppc', 'life', 'growth'];

export const SOURCE_NOTE =
  'Source: World Bank, World Development Indicators (api.worldbank.org), ' +
  'downloaded 28 November 2026. Figures are as published for 2019-2023.';

// Twelve countries: the six largest economies and the largest countries
// by population across the regions, so every region has a member.
export const COUNTRIES = [
  { code: 'USA', name: 'United States', region: 'North America',
    pop: [330.23, 331.58, 332.1, 334.0, 336.76],
    gdp: [21539.98, 21375.28, 23725.65, 26054.61, 27811.52],
    gdppc: [65228, 64465, 71441, 78009, 82587],
    life: [78.79, 76.98, 76.33, 77.43, 78.39],
    growth: [2.58, -2.08, 6.15, 2.52, 2.93] },
  { code: 'CHN', name: 'China', region: 'East Asia',
    pop: [1407.74, 1411.1, 1412.36, 1412.17, 1410.71],
    gdp: [14560.17, 14996.41, 18201.7, 18316.77, 18270.36],
    gdppc: [10343, 10627, 12887, 12971, 12951],
    life: [77.94, 78.02, 78.12, 78.2, 77.95],
    growth: [6.07, 2.34, 8.57, 3.13, 5.42] },
  { code: 'IND', name: 'India', region: 'South Asia',
    pop: [1389.03, 1402.62, 1414.2, 1425.42, 1438.07],
    gdp: [2835.61, 2674.85, 3167.27, 3249.94, 3500.91],
    gdppc: [2041, 1907, 2240, 2280, 2434],
    life: [70.75, 70.16, 67.28, 71.7, 72.0],
    growth: [3.87, -5.78, 9.69, 7.61, 7.21] },
  { code: 'JPN', name: 'Japan', region: 'East Asia',
    pop: [126.63, 126.26, 125.68, 125.12, 124.52],
    gdp: [5245.76, 5189.2, 5225.93, 4447.98, 4384.85],
    gdppc: [41425, 41099, 41581, 35548, 35215],
    life: [84.36, 84.56, 84.45, 84.0, 84.04],
    growth: [-0.31, -4.28, 3.56, 1.33, 0.72] },
  { code: 'DEU', name: 'Germany', region: 'Europe',
    pop: [83.09, 83.16, 83.2, 83.18, 83.29],
    gdp: [3959.89, 3941.4, 4355.25, 4201.02, 4562.21],
    gdppc: [47656, 47395, 52349, 50507, 54777],
    life: [81.29, 81.04, 80.79, 80.61, 81.04],
    growth: [0.98, -4.13, 3.91, 1.81, -0.87] },
  { code: 'GBR', name: 'United Kingdom', region: 'Europe',
    pop: [66.63, 66.74, 66.98, 67.64, 68.53],
    gdp: [2875.71, 2724.0, 3194.56, 3181.24, 3420.8],
    gdppc: [43161, 40815, 47696, 47035, 49920],
    life: [81.37, 80.33, 80.65, 81.01, 81.24],
    growth: [1.26, -10.05, 8.54, 5.15, 0.27] },
  { code: 'FRA', name: 'France', region: 'Europe',
    pop: [67.38, 67.6, 67.84, 68.18, 68.37],
    gdp: [2722.79, 2647.93, 2966.43, 2794.79, 3056.25],
    gdppc: [40408, 39170, 43725, 40989, 44700],
    life: [82.83, 82.18, 82.32, 82.13, 82.83],
    growth: [2.03, -7.44, 6.88, 2.72, 1.44] },
  { code: 'BRA', name: 'Brazil', region: 'South America',
    pop: [207.46, 208.66, 209.55, 210.31, 211.14],
    gdp: [1873.29, 1476.11, 1670.65, 1951.92, 2191.13],
    gdppc: [9030, 7074, 7973, 9281, 10378],
    life: [75.81, 74.51, 73.04, 74.87, 75.85],
    growth: [1.22, -3.28, 4.76, 3.02, 3.24] },
  { code: 'IDN', name: 'Indonesia', region: 'Southeast Asia',
    pop: [272.49, 274.81, 276.76, 278.83, 281.19],
    gdp: [1119.1, 1059.05, 1186.51, 1319.1, 1371.17],
    gdppc: [4107, 3854, 4287, 4731, 4876],
    life: [70.35, 68.82, 67.45, 70.92, 71.15],
    growth: [5.02, -2.07, 3.7, 5.31, 5.05] },
  { code: 'MEX', name: 'Mexico', region: 'North America',
    pop: [125.76, 126.8, 127.65, 128.61, 129.74],
    gdp: [1304.11, 1121.06, 1316.57, 1466.93, 1794.41],
    gdppc: [10370, 8841, 10314, 11406, 13831],
    life: [74.53, 70.45, 69.75, 73.97, 75.07],
    growth: [-0.39, -8.35, 6.05, 3.71, 3.11] },
  { code: 'KOR', name: 'South Korea', region: 'East Asia',
    pop: [51.76, 51.84, 51.77, 51.67, 51.71],
    gdp: [1751.05, 1744.07, 1942.31, 1799.36, 1844.8],
    gdppc: [33827, 33646, 37518, 34822, 35674],
    life: [83.23, 83.43, 83.53, 82.68, 83.43],
    growth: [2.31, -0.7, 4.61, 2.73, 1.58] },
  { code: 'NGA', name: 'Nigeria', region: 'Africa',
    pop: [209.49, 214.0, 218.53, 223.15, 227.88],
    gdp: [668.22, 598.59, 609.15, 646.95, 487.39],
    gdppc: [3190, 2797, 2787, 2899, 2139],
    life: [53.01, 53.07, 53.45, 54.08, 54.46],
    growth: [2.21, -6.37, 1.11, 4.32, 3.32] },
];

export function countryByCode(code) {
  return COUNTRIES.find((c) => c.code === code) ?? null;
}

export function latest(country, indicatorKey) {
  const series = country[indicatorKey];
  return series[series.length - 1];
}

// Change between the first and last year of the series, in percent.
export function changePct(country, indicatorKey) {
  const series = country[indicatorKey];
  const first = series[0];
  const last = series[series.length - 1];
  if (first === 0) return 0;
  return ((last - first) / Math.abs(first)) * 100;
}

// Rank of a country on one indicator in the latest year (1 = highest).
export function rankOf(country, indicatorKey) {
  const value = latest(country, indicatorKey);
  const sorted = [...COUNTRIES]
    .map((c) => latest(c, indicatorKey))
    .sort((a, b) => b - a);
  return sorted.indexOf(value) + 1;
}
