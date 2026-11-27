import { useEffect, useMemo, useState } from 'react'
import Page from '../components/Page.jsx'
import { WEAPONS_COUNTRIES, COUNTRY_WEAPON_SECTIONS } from '../data/weaponsCountries.js'
import './Weapons.css'

const CATEGORIES = [...new Set([
  'Air Defense', 'Missile Defense', 'Aircraft', 'Naval Systems', 'Radar', 'Drones', 'Small Arms',
  ...Object.values(COUNTRY_WEAPON_SECTIONS).flatMap((sections) => Object.keys(sections)),
])]

function getWeapon(sectionMap, countrySlug, category, weaponSlug) {
  return (sectionMap[countrySlug]?.[category] || []).find((item) => item.slug === weaponSlug)
}

function CompareRow({ label, valueA, valueB }) {
  return (
    <tr className="cmp__row">
      <th scope="row" className="cmp__th">{label}</th>
      <td className="cmp__td">{valueA}</td>
      <td className="cmp__td">{valueB}</td>
    </tr>
  )
}

function CompareHead({ country, fallback }) {
  return (
    <div className="cmp__country-head" aria-label={country?.name || fallback}>
      <div className="cmp__country-flag-shell" style={{ backgroundColor: country?.flagBackground || '#111' }}>
        {country ? (
          <img className="cmp__country-flag" src={country.flag} alt="" aria-hidden="true" />
        ) : null}
      </div>
    </div>
  )
}

export default function WeaponsComparePage() {
  const [draftCountryA, setDraftCountryA] = useState('in')
  const [draftCountryB, setDraftCountryB] = useState('pk')
  const [draftCategory, setDraftCategory] = useState('Air Defense')
  const [draftSystemA, setDraftSystemA] = useState('akash')
  const [draftSystemB, setDraftSystemB] = useState('ly-80')
  const [applied, setApplied] = useState({
    countryA: 'in',
    countryB: 'pk',
    category: 'Air Defense',
    systemA: 'akash',
    systemB: 'ly-80',
  })

  const listA = useMemo(() => COUNTRY_WEAPON_SECTIONS[draftCountryA]?.[draftCategory] || [], [draftCountryA, draftCategory])
  const listB = useMemo(() => COUNTRY_WEAPON_SECTIONS[draftCountryB]?.[draftCategory] || [], [draftCountryB, draftCategory])

  useEffect(() => {
    if (listA.length > 0 && !listA.some((item) => item.slug === draftSystemA)) {
      setDraftSystemA(listA[0].slug)
    }
  }, [listA, draftSystemA])

  useEffect(() => {
    if (listB.length > 0 && !listB.some((item) => item.slug === draftSystemB)) {
      setDraftSystemB(listB[0].slug)
    }
  }, [listB, draftSystemB])

  const countryA = WEAPONS_COUNTRIES.find((c) => c.slug === applied.countryA)
  const countryB = WEAPONS_COUNTRIES.find((c) => c.slug === applied.countryB)
  const appliedListA = COUNTRY_WEAPON_SECTIONS[applied.countryA]?.[applied.category] || []
  const appliedListB = COUNTRY_WEAPON_SECTIONS[applied.countryB]?.[applied.category] || []
  const weaponA = getWeapon(COUNTRY_WEAPON_SECTIONS, applied.countryA, applied.category, applied.systemA)
  const weaponB = getWeapon(COUNTRY_WEAPON_SECTIONS, applied.countryB, applied.category, applied.systemB)
  const rankA = countryA?.firepowerRank ? `#${countryA.firepowerRank}` : 'Pending'
  const rankB = countryB?.firepowerRank ? `#${countryB.firepowerRank}` : 'Pending'
  const tierA = countryA ? `Tier ${countryA.tier}` : 'Unknown'
  const tierB = countryB ? `Tier ${countryB.tier}` : 'Unknown'

  const runCompare = () => {
    setApplied({
      countryA: draftCountryA,
      countryB: draftCountryB,
      category: draftCategory,
      systemA: draftSystemA,
      systemB: draftSystemB,
    })
  }

  return (
    <Page
      eyebrow="Weapons"
      title="Compare Systems"
      path="/weapons/compare"
      lead="Compare two countries by category and review the details side by side."
    >
      <div className="cmp">
        <div className="cmp__controls">
          <label className="cmp__field cmp__field--full">
            <span>Category</span>
            <select value={draftCategory} onChange={(e) => setDraftCategory(e.target.value)}>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <div className="cmp__pair">
            <label className="cmp__field">
              <span>Country A</span>
              <select value={draftCountryA} onChange={(e) => setDraftCountryA(e.target.value)}>
                {WEAPONS_COUNTRIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
            </label>
            <label className="cmp__field">
              <span>Country B</span>
              <select value={draftCountryB} onChange={(e) => setDraftCountryB(e.target.value)}>
                {WEAPONS_COUNTRIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
            </label>
          </div>
          <div className="cmp__pair">
            <label className="cmp__field">
              <span>System A</span>
              <select value={draftSystemA} onChange={(e) => setDraftSystemA(e.target.value)}>
                {listA.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
              </select>
            </label>
            <label className="cmp__field">
              <span>System B</span>
              <select value={draftSystemB} onChange={(e) => setDraftSystemB(e.target.value)}>
                {listB.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
              </select>
            </label>
          </div>
        </div>
        <div className="cmp__actions cmp__actions--bottom">
          <button type="button" className="pg__cta-btn cmp__cta" onClick={runCompare}>
            Compare systems
          </button>
          <p className="cmp__hint">Pick the countries and category first, then lock the comparison with the button.</p>
        </div>
        <div className="cmp__table-wrap">
          <table className="cmp__table">
            <thead>
              <tr>
                <th className="cmp__th" />
                <th className="cmp__head">
                  <CompareHead country={countryA} fallback="Country A" />
                </th>
                <th className="cmp__head">
                  <CompareHead country={countryB} fallback="Country B" />
                </th>
              </tr>
            </thead>
            <tbody>
              <CompareRow label="Country" valueA={countryA?.name || 'Unknown'} valueB={countryB?.name || 'Unknown'} />
              <CompareRow label="Rank" valueA={rankA} valueB={rankB} />
              <CompareRow label="Tier" valueA={tierA} valueB={tierB} />
              <CompareRow label="Category" valueA={applied.category} valueB={applied.category} />
              <CompareRow label="System" valueA={weaponA?.name || 'No system selected'} valueB={weaponB?.name || 'No system selected'} />
              <CompareRow
                label="Systems indexed"
                valueA={`${appliedListA.length} options`}
                valueB={`${appliedListB.length} options`}
              />
            </tbody>
          </table>
        </div>
        <p className="pg__note">This view is now built as a comparison table, which is much easier to scan and actually useful for side-by-side reading.</p>
      </div>
    </Page>
  )
}
