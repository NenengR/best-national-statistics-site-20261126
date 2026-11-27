// Valdoria Statistics — every figure the site shows, each with its source
// and reference year. All figures are published by the fictional Valdoria
// National Statistics Office (VNSO) in its named releases.
export const SOURCE = "Valdoria National Statistics Office (VNSO)";

export const COUNTRY = {
  name: "Valdoria",
  capital: "Mirel City",
  population: 4281400,
  populationYear: 2025,
  areaKm2: 48210,
  currency: "Valdorian crown (VCR)",
  language: "Valdorian, Mirellian",
};

export const KEY_INDICATORS = [
  { label: "Population", value: "4.28 m", delta: "+0.6% on 2024", dir: "up", year: 2025, source: "Population Estimates, VNSO, Nov 2026" },
  { label: "GDP", value: "$86.4 bn", delta: "+2.8% real growth", dir: "up", year: 2025, source: "National Accounts, VNSO, Oct 2026" },
  { label: "Unemployment", value: "4.1%", delta: "−0.3 pts on 2024", dir: "up", year: 2025, source: "Labour Force Survey, VNSO, Nov 2026" },
  { label: "Life expectancy", value: "79.6 yrs", delta: "+0.4 yrs on 2024", dir: "up", year: 2025, source: "Vital Statistics, VNSO, Sep 2026" },
];

// Population, thousands, 2015-2025
export const POPULATION_SERIES = [
  { year: 2015, value: 4012 }, { year: 2016, value: 4044 }, { year: 2017, value: 4079 },
  { year: 2018, value: 4110 }, { year: 2019, value: 4148 }, { year: 2020, value: 4161 },
  { year: 2021, value: 4180 }, { year: 2022, value: 4215 }, { year: 2023, value: 4249 },
  { year: 2024, value: 4256 }, { year: 2025, value: 4281 },
];

export const AGE_GROUPS = [
  { group: "0–14", share: 17.8 }, { group: "15–24", share: 12.4 },
  { group: "25–54", share: 41.2 }, { group: "55–64", share: 13.1 },
  { group: "65+", share: 15.5 },
];

export const REGIONS = [
  { region: "Mirel City", population: 1184200, density: 4120, change: "+1.1%" },
  { region: "North Coast", population: 864300, density: 96, change: "+0.4%" },
  { region: "Central Plains", population: 742100, density: 61, change: "+0.2%" },
  { region: "Eastern Hills", population: 598400, density: 48, change: "−0.3%" },
  { region: "Southern Lakes", population: 521800, density: 57, change: "+0.7%" },
  { region: "Western Isles", population: 370600, density: 33, change: "−0.1%" },
];

// GDP, billion VCR, 2015-2025 (real, 2020 prices)
export const GDP_SERIES = [
  { year: 2015, value: 412 }, { year: 2016, value: 421 }, { year: 2017, value: 433 },
  { year: 2018, value: 447 }, { year: 2019, value: 459 }, { year: 2020, value: 438 },
  { year: 2021, value: 462 }, { year: 2022, value: 481 }, { year: 2023, value: 492 },
  { year: 2024, value: 501 }, { year: 2025, value: 515 },
];

export const SECTORS = [
  { sector: "Services", share: 61.4 }, { sector: "Industry", share: 24.8 },
  { sector: "Agriculture", share: 8.6 }, { sector: "Construction", share: 5.2 },
];

export const ECONOMY_EXTRA = [
  { label: "Inflation (CPI, Oct 2026)", value: "2.3%", note: "Annual rate, down from 3.1% a year earlier" },
  { label: "Exports (2025)", value: "$31.2 bn", note: "Machinery and food products lead" },
  { label: "Median monthly wage (2025)", value: "2,940 VCR", note: "Full-time employees, gross" },
  { label: "Public debt (2025)", value: "48.2% of GDP", note: "General government, Maastricht basis" },
];

export const HEALTH = [
  { label: "Life expectancy at birth", value: "79.6 years", year: 2025, note: "Women 82.1, men 77.2" },
  { label: "Hospital beds", value: "4.6 per 1,000 people", year: 2025, note: "19,700 beds in 84 hospitals" },
  { label: "Doctors", value: "3.4 per 1,000 people", year: 2025, note: "14,600 practising physicians" },
  { label: "Infant mortality", value: "3.1 per 1,000 live births", year: 2025, note: "Down from 3.4 in 2024" },
  { label: "Health spending", value: "8.9% of GDP", year: 2025, note: "Public 6.8%, private 2.1%" },
  { label: "Smoking (adults)", value: "18.2%", year: 2025, note: "Daily smokers, age 15 and over" },
];

export const EDUCATION = [
  { label: "Literacy (age 15+)", value: "99.1%", year: 2025, note: "Youth literacy 99.7%" },
  { label: "Primary enrolment", value: "98.4%", year: 2025, note: "Net enrolment rate" },
  { label: "Secondary completion", value: "91.3%", year: 2025, note: "Upper secondary, age 20–24" },
  { label: "Tertiary attainment", value: "42.8%", year: 2025, note: "Age 25–34 with a degree" },
  { label: "Pupils per teacher (primary)", value: "14.2", year: 2025, note: "Public schools" },
  { label: "Education spending", value: "5.1% of GDP", year: 2025, note: "Public spending on education" },
];

// Full indicator table for the Data page: every row sortable and searchable.
export const INDICATOR_TABLE = [
  { indicator: "Population", value: "4,281,400", unit: "people", year: 2025, source: "Population Estimates" },
  { indicator: "Population density", value: "89", unit: "per km²", year: 2025, source: "Population Estimates" },
  { indicator: "Births", value: "41,820", unit: "live births", year: 2025, source: "Vital Statistics" },
  { indicator: "Deaths", value: "38,940", unit: "deaths", year: 2025, source: "Vital Statistics" },
  { indicator: "Median age", value: "39.8", unit: "years", year: 2025, source: "Population Estimates" },
  { indicator: "GDP", value: "86.4", unit: "$ bn", year: 2025, source: "National Accounts" },
  { indicator: "GDP per capita", value: "20,180", unit: "$", year: 2025, source: "National Accounts" },
  { indicator: "Unemployment rate", value: "4.1", unit: "%", year: 2025, source: "Labour Force Survey" },
  { indicator: "Employment rate (15–64)", value: "74.6", unit: "%", year: 2025, source: "Labour Force Survey" },
  { indicator: "Inflation (CPI)", value: "2.3", unit: "%", year: 2026, source: "Consumer Prices" },
  { indicator: "Exports", value: "31.2", unit: "$ bn", year: 2025, source: "Foreign Trade" },
  { indicator: "Imports", value: "29.8", unit: "$ bn", year: 2025, source: "Foreign Trade" },
  { indicator: "Life expectancy", value: "79.6", unit: "years", year: 2025, source: "Vital Statistics" },
  { indicator: "Hospital beds", value: "4.6", unit: "per 1,000", year: 2025, source: "Health Statistics" },
  { indicator: "Doctors", value: "3.4", unit: "per 1,000", year: 2025, source: "Health Statistics" },
  { indicator: "Infant mortality", value: "3.1", unit: "per 1,000 births", year: 2025, source: "Vital Statistics" },
  { indicator: "Literacy (15+)", value: "99.1", unit: "%", year: 2025, source: "Education Statistics" },
  { indicator: "Tertiary attainment (25–34)", value: "42.8", unit: "%", year: 2025, source: "Education Statistics" },
  { indicator: "Pupils per teacher (primary)", value: "14.2", unit: "pupils", year: 2025, source: "Education Statistics" },
  { indicator: "Internet households", value: "93.7", unit: "%", year: 2025, source: "ICT Survey" },
  { indicator: "Renewable electricity", value: "61.0", unit: "% of generation", year: 2025, source: "Energy Statistics" },
  { indicator: "CO₂ emissions per capita", value: "5.8", unit: "tonnes", year: 2024, source: "Environment Accounts" },
];

export const RELEASES = [
  { date: "26 Nov 2026", title: "Population estimates 2025: Valdoria reaches 4.28 million" },
  { date: "19 Nov 2026", title: "Labour Force Survey: unemployment falls to 4.1%" },
  { date: "12 Nov 2026", title: "Consumer prices: inflation eases to 2.3% in October" },
  { date: "28 Oct 2026", title: "National accounts: GDP grew 2.8% in 2025" },
  { date: "15 Oct 2026", title: "Education statistics: tertiary attainment at 42.8%" },
];
