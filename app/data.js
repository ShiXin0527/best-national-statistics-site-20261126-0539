/* NationLens data: approximate 2024 figures compiled from World Bank WDI 2024
   and UN World Population Prospects 2024. Population in millions, GDP in USD
   billions, GDP per capita in USD. Unemployment / inflation in percent. */
const COUNTRIES = [
  { code: "chn", name: "China", region: "East Asia", pop: 1408, popSeries: [1436, 1439, 1412, 1411, 1409, 1408],
    gdp: 18532, gdpCap: 13160, unemp: 5.1, infl: 0.2, life: 78.6, medianAge: 39.0, urban: 66.2,
    note: "World's second-largest economy; manufacturing and exports drive growth, services now over half of GDP." },
  { code: "usa", name: "United States", region: "North America", pop: 340, popSeries: [328, 331, 333, 336, 338, 340],
    gdp: 29178, gdpCap: 85800, unemp: 4.0, infl: 2.9, life: 78.4, medianAge: 38.5, urban: 83.3,
    note: "World's largest economy; services dominate, with technology, finance and healthcare leading output." },
  { code: "ind", name: "India", region: "South Asia", pop: 1451, popSeries: [1380, 1396, 1417, 1430, 1441, 1451],
    gdp: 3910, gdpCap: 2700, unemp: 4.2, infl: 4.7, life: 67.7, medianAge: 28.4, urban: 36.6,
    note: "World's most populous country; fast-growing services and digital economy, young median age." },
  { code: "jpn", name: "Japan", region: "East Asia", pop: 124, popSeries: [126, 126, 125, 125, 124, 124],
    gdp: 4026, gdpCap: 32500, unemp: 2.5, infl: 2.7, life: 84.0, medianAge: 49.5, urban: 92.0,
    note: "Oldest large population on earth; high life expectancy, very low unemployment, export-led industry." },
  { code: "deu", name: "Germany", region: "Europe", pop: 85, popSeries: [83, 83, 84, 84, 84, 85],
    gdp: 4659, gdpCap: 55100, unemp: 3.5, infl: 2.5, life: 81.2, medianAge: 46.8, urban: 77.6,
    note: "Europe's largest economy; engineering, cars and chemicals anchor a strong export sector." },
  { code: "bra", name: "Brazil", region: "South America", pop: 216, popSeries: [211, 213, 214, 215, 216, 216],
    gdp: 2174, gdpCap: 10000, unemp: 6.6, infl: 4.4, life: 76.1, medianAge: 35.4, urban: 88.0,
    note: "South America's largest economy; agriculture, mining and energy sit beside big coastal cities." },
  { code: "gbr", name: "United Kingdom", region: "Europe", pop: 69, popSeries: [67, 67, 68, 68, 69, 69],
    gdp: 3381, gdpCap: 49000, unemp: 4.3, infl: 2.5, life: 81.2, medianAge: 40.6, urban: 84.4,
    note: "Services-led economy centred on London finance, creative industries and research." },
  { code: "fra", name: "France", region: "Europe", pop: 69, popSeries: [67, 68, 68, 68, 68, 69],
    gdp: 3052, gdpCap: 44500, unemp: 7.4, infl: 2.0, life: 82.9, medianAge: 42.6, urban: 81.5,
    note: "Second-largest economy in the EU; tourism, luxury goods, aerospace and agriculture." },
];
const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];
const INDICATORS = [
  { key: "pop", label: "Population (millions)", fmt: (v) => v.toLocaleString("en-US") },
  { key: "gdp", label: "GDP (USD billions)", fmt: (v) => "$" + v.toLocaleString("en-US") },
  { key: "gdpCap", label: "GDP per capita (USD)", fmt: (v) => "$" + v.toLocaleString("en-US") },
  { key: "unemp", label: "Unemployment (%)", fmt: (v) => v.toFixed(1) + "%" },
  { key: "infl", label: "Inflation (%)", fmt: (v) => v.toFixed(1) + "%" },
  { key: "life", label: "Life expectancy (years)", fmt: (v) => v.toFixed(1) },
  { key: "medianAge", label: "Median age (years)", fmt: (v) => v.toFixed(1) },
  { key: "urban", label: "Urban population (%)", fmt: (v) => v.toFixed(1) + "%" },
];
const SOURCES = [
  "World Bank, World Development Indicators 2024 — GDP, GDP per capita, unemployment, inflation, urban population.",
  "United Nations, World Population Prospects 2024 — population, median age, life expectancy.",
  "Figures are rounded approximations for browsing and comparison, not official releases.",
];
