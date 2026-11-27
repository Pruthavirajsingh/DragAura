import countries from 'world-countries'
import { INDIA_EQUIPMENT_SECTIONS } from './indiaEquipment.js'
import { CHINA_EQUIPMENT_SECTIONS } from './chinaEquipment.js'
import { USA_EQUIPMENT_SECTIONS } from './usaEquipment.js'
import { RUSSIA_EQUIPMENT_SECTIONS } from './russiaEquipment.js'
import { PAKISTAN_EQUIPMENT_SECTIONS } from './pakistanEquipment.js'
import { ISRAEL_EQUIPMENT_SECTIONS } from './israelEquipment.js'
import { TURKIYE_EQUIPMENT_SECTIONS } from './turkiyeEquipment.js'

const COUNTRY_OVERRIDES = {
  AF: { continent: 'Asia', categories: ['Air Defense', 'Missile Systems', 'Small Arms'], flagBackground: '#ffffff' },
  AU: { continent: 'Oceania', categories: ['Air Defense', 'Naval Systems', 'Radar'] },
  BD: { continent: 'Asia', categories: ['Air Defense', 'Missile Systems', 'Naval Systems'] },
  CN: { continent: 'Asia', categories: ['Air Defense', 'Missile Systems', 'Aircraft', 'Naval Systems'] },
  FR: { continent: 'Europe', categories: ['Air Defense', 'Missile Systems', 'Aircraft', 'Naval Systems'] },
  IN: { continent: 'Asia', categories: ['Air Defense', 'Missile Defense', 'Aircraft', 'Naval Systems'] },
  IR: { continent: 'Asia', categories: ['Air Defense', 'Missile Systems', 'Drones'] },
  IL: { continent: 'Asia', categories: ['Air Defense', 'Missile Defense', 'Drones', 'Radar'] },
  JP: { continent: 'Asia', categories: ['Air Defense', 'Naval Systems', 'Aircraft'] },
  NP: { continent: 'Asia', categories: ['Small Arms', 'Air Defense'] },
  PK: { continent: 'Asia', categories: ['Air Defense', 'Missile Defense', 'Aircraft', 'Naval Systems'] },
  RU: { continent: 'Europe', categories: ['Air Defense', 'Missile Defense', 'Aircraft', 'Naval Systems'] },
  US: { continent: 'North America', categories: ['Air Defense', 'Missile Defense', 'Aircraft', 'Naval Systems'] },
}

const FIREPOWER_RANK_ORDER = [
  'United States',
  'Russia',
  'China',
  'India',
  'South Korea',
  'France',
  'Japan',
  'United Kingdom',
  'Turkiye',
  'Italy',
  'Brazil',
  'Germany',
  'Indonesia',
  'Pakistan',
  'Israel',
  'Iran',
  'Australia',
  'Spain',
  'Egypt',
  'Ukraine',
  'Poland',
  'Taiwan',
  'Vietnam',
  'Thailand',
  'Saudi Arabia',
  'Sweden',
  'Algeria',
  'Canada',
  'Singapore',
  'Greece',
  'North Korea',
  'Argentina',
  'Nigeria',
  'Netherlands',
  'Myanmar',
  'Mexico',
  'Bangladesh',
  'Portugal',
  'Norway',
  'South Africa',
  'Philippines',
  'Malaysia',
  'Colombia',
  'Iraq',
  'Denmark',
  'Switzerland',
  'Ethiopia',
  'Finland',
  'Chile',
  'Peru',
  'Venezuela',
  'Romania',
  'Uzbekistan',
  'United Arab Emirates',
  'Czechia',
  'Morocco',
  'Hungary',
  'Kazakhstan',
  'Angola',
  'Azerbaijan',
  'Belgium',
  'Bulgaria',
  'Serbia',
  'Democratic Republic of the Congo',
  'Cuba',
  'Sudan',
  'Austria',
  'Sri Lanka',
  'Slovakia',
  'Belarus',
  'Qatar',
  'Ecuador',
  'Croatia',
  'Jordan',
  'Bahrain',
  'Kuwait',
  'Albania',
  'Turkmenistan',
  'Tunisia',
  'Libya',
  'Paraguay',
  'Bolivia',
  'Cambodia',
  'Kenya',
  'Chad',
  'Oman',
  'Syria',
  'Lithuania',
  'Tanzania',
  'New Zealand',
  'Slovenia',
  'Mozambique',
  'Mongolia',
  'Ireland',
  'Georgia',
  'Guatemala',
  'Uruguay',
  'Yemen',
  'Cameroon',
  'Tajikistan',
  'Armenia',
  'Latvia',
  'Honduras',
  'Mali',
  'Zimbabwe',
  'Estonia',
  'Uganda',
  'Ivory Coast',
  'Kyrgyzstan',
  'Luxembourg',
  'Zambia',
  'Ghana',
  'South Sudan',
  'North Macedonia',
  'Dominican Republic',
  'Nicaragua',
  'Republic of the Congo',
  'Lebanon',
  'Eritrea',
  'Niger',
  'Afghanistan',
  'Namibia',
  'Mauritania',
  'Nepal',
  'Laos',
  'Senegal',
  'Burkina Faso',
  'Montenegro',
  'El Salvador',
  'Botswana',
  'Madagascar',
  'Gabon',
  'Bosnia and Herzegovina',
  'Iceland',
  'Panama',
  'Moldova',
  'Somalia',
  'Benin',
  'Kosovo',
  'Sierra Leone',
  'Liberia',
  'Suriname',
  'Central African Republic',
  'Belize',
  'Bhutan',
]

function normalizeCountryName(name) {
  return name
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/gi, ' ')
    .trim()
    .toLowerCase()
}

const FIREPOWER_RANKS = new Map(
  FIREPOWER_RANK_ORDER.map((name, index) => [normalizeCountryName(name), index + 1])
)

function getTier(rank) {
  if (rank && rank <= 25) return 1
  if (rank && rank <= 50) return 2
  return 3
}

const CATEGORY_DEFAULTS = ['Air Defense', 'Missile Systems', 'Aircraft']

function getContinent(country) {
  if (COUNTRY_OVERRIDES[country.cca2]?.continent) return COUNTRY_OVERRIDES[country.cca2].continent
  if (country.region === 'Europe') return 'Europe'
  if (country.region === 'Asia') return 'Asia'
  if (country.region === 'Africa') return 'Africa'
  if (country.region === 'Oceania') return 'Oceania'
  if (country.region === 'Americas') {
    if (country.subregion === 'South America') return 'South America'
    return 'North America'
  }
  return 'Other'
}

function getCategories(country) {
  return COUNTRY_OVERRIDES[country.cca2]?.categories || CATEGORY_DEFAULTS
}

function getFlagUrl(code) {
  return `/flags/${code.toLowerCase()}.webp`
}

function getFlagBackground(country) {
  return COUNTRY_OVERRIDES[country.cca2]?.flagBackground || '#111111'
}

function getFirepowerRank(country) {
  return (
    FIREPOWER_RANKS.get(normalizeCountryName(country.name.common))
    || FIREPOWER_RANKS.get(normalizeCountryName(country.name.official))
    || null
  )
}

function compareCountries(a, b) {
  const rankA = a.firepowerRank ?? Number.POSITIVE_INFINITY
  const rankB = b.firepowerRank ?? Number.POSITIVE_INFINITY

  return rankA - rankB || a.name.localeCompare(b.name)
}

export const WEAPONS_COUNTRIES = countries
  .filter((country) => country.name?.common)
  .map((country) => {
    const firepowerRank = getFirepowerRank(country)

    return {
      name: country.name.common,
      continent: getContinent(country),
      slug: country.cca2.toLowerCase(),
      flag: getFlagUrl(country.cca2),
      flagBackground: getFlagBackground(country),
      categories: getCategories(country),
      tier: getTier(firepowerRank),
      firepowerRank,
    }
  })
  .sort(compareCountries)

export const WEAPONS_COUNTRY_INDEX = Object.fromEntries(
  WEAPONS_COUNTRIES.map((country) => [country.slug, country.firepowerRank ?? null])
)

const CONTINENT_NAMES = ['Africa', 'Asia', 'Europe', 'North America', 'Oceania', 'South America', 'Other']

const CONTINENT_POWER_STATS = Object.fromEntries(
  CONTINENT_NAMES.map((continent) => {
    const topTwentyCountries = WEAPONS_COUNTRIES.filter(
      (country) => country.continent === continent && country.firepowerRank && country.firepowerRank <= 20
    )

    return [continent, {
      count: topTwentyCountries.length,
      bestRank: Math.min(...topTwentyCountries.map((country) => country.firepowerRank), Infinity),
    }]
  })
)

export const CONTINENTS = [...CONTINENT_NAMES].sort((continentA, continentB) => {
  if (continentA === continentB) return 0
  if (continentA === 'Other') return 1
  if (continentB === 'Other') return -1

  const statsA = CONTINENT_POWER_STATS[continentA]
  const statsB = CONTINENT_POWER_STATS[continentB]

  return statsB.count - statsA.count
    || statsA.bestRank - statsB.bestRank
    || continentA.localeCompare(continentB)
})

export const GROUPED_COUNTRIES = CONTINENTS.map((continent) => ({
  continent,
  countries: WEAPONS_COUNTRIES.filter((country) => country.continent === continent),
}))

export function getCountryBySlug(slug) {
  return WEAPONS_COUNTRIES.find((country) => country.slug === slug)
}

const EXISTING_WEAPON_SECTIONS = {
  in: {
    'Air Defense': [
      { name: 'Akash', slug: 'akash' },
      { name: 'S-400 Triumf', slug: 's-400-triumf' },
    ],
    'Missile Defense': [
      { name: 'Prithvi Defence Vehicle', slug: 'prithvi-defence-vehicle' },
      { name: 'Advanced Air Defence', slug: 'advanced-air-defence' },
    ],
    Aircraft: [
      { name: 'Su-30MKI', slug: 'su-30mki' },
      { name: 'Tejas', slug: 'tejas' },
    ],
    'Naval Systems': [
      { name: 'Project 15B Destroyer', slug: 'project-15b-destroyer' },
      { name: 'Arihant-class submarine', slug: 'arihant-class-submarine' },
    ],
  },
  pk: {
    'Air Defense': [
      { name: 'LY-80', slug: 'ly-80' },
      { name: 'HQ-9/P', slug: 'hq-9p' },
    ],
    'Missile Defense': [
      { name: 'Ababeel', slug: 'ababeel' },
      { name: 'Shaheen', slug: 'shaheen' },
    ],
  },
  cn: {
    'Air Defense': [
      { name: 'HQ-9', slug: 'hq-9' },
      { name: 'HQ-22', slug: 'hq-22' },
    ],
  },
}

const indiaSections = Object.fromEntries(
  Object.entries(INDIA_EQUIPMENT_SECTIONS).map(([category, records]) => [category, [...records]])
)
const importedSlugs = new Set(Object.values(indiaSections).flat().map((item) => item.slug))
for (const [category, records] of Object.entries(EXISTING_WEAPON_SECTIONS.in)) {
  for (const record of records) {
    if (!importedSlugs.has(record.slug)) (indiaSections[category] ||= []).push(record)
  }
}

const chinaSections = Object.fromEntries(
  Object.entries(CHINA_EQUIPMENT_SECTIONS).map(([category, records]) => [category, [...records]])
)
const chinaSlugs = new Set(Object.values(chinaSections).flat().map((item) => item.slug))
for (const [category, records] of Object.entries(EXISTING_WEAPON_SECTIONS.cn)) {
  for (const record of records) {
    if (!chinaSlugs.has(record.slug)) (chinaSections[category] ||= []).push(record)
  }
}

const pakistanSections = Object.fromEntries(
  Object.entries(PAKISTAN_EQUIPMENT_SECTIONS).map(([category, records]) => [category, [...records]])
)
const pakistanSlugs = new Set(Object.values(pakistanSections).flat().map((item) => item.slug))
for (const [category, records] of Object.entries(EXISTING_WEAPON_SECTIONS.pk)) {
  for (const record of records) {
    if (!pakistanSlugs.has(record.slug)) (pakistanSections[category] ||= []).push(record)
  }
}

export const COUNTRY_WEAPON_SECTIONS = {
  ...EXISTING_WEAPON_SECTIONS,
  in: indiaSections,
  cn: chinaSections,
  us: USA_EQUIPMENT_SECTIONS,
  ru: RUSSIA_EQUIPMENT_SECTIONS,
  pk: pakistanSections,
  il: ISRAEL_EQUIPMENT_SECTIONS,
  tr: TURKIYE_EQUIPMENT_SECTIONS,
}
