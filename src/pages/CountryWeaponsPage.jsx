import { Link, useParams } from 'react-router-dom'
import Page from '../components/Page.jsx'
import { getCountryBySlug, COUNTRY_WEAPON_SECTIONS } from '../data/weaponsCountries.js'
import './Weapons.css'
import { hasEquipmentDetail } from '../data/equipmentPresentation.js'

export default function CountryWeaponsPage() {
  const { countrySlug } = useParams()
  const country = getCountryBySlug(countrySlug)
  const sections = COUNTRY_WEAPON_SECTIONS[countrySlug] || {}
  const categoryNames = Object.keys(sections)

  if (!country) {
    return (
      <Page eyebrow="Weapons" title="Country not found" path="/weapons">
        <p className="pg__p">This country is not in the current atlas yet.</p>
      </Page>
    )
  }

  return (
    <Page
      eyebrow="Weapons"
      title={country.name}
      path={`/weapons/${country.slug}`}
      lead={`An index of weapon families and platform categories associated with ${country.name}.`}
    >
      <div className="cw">
        <div className="cw__hero">
          <div className="cw__flag-shell" style={{ backgroundColor: country.flagBackground }}>
            <img className="cw__flag" src={country.flag} alt={`${country.name} flag`} />
          </div>
          <div>
            <p className="cw__kicker">Country index</p>
            <h2 className="cw__title">{country.name}</h2>
            <p className="cw__meta">{country.continent}</p>
          </div>
        </div>

        {categoryNames.map((category) => (
          <section key={category} className="cw__section">
            <div className="cw__section-head">
              <h3 className="cw__section-title">{category}</h3>
            </div>
            <div className="pg__list">
              {sections[category].map((weapon) => (
                <Link key={weapon.slug} className="pg__list-item cw__item" to={`/weapons/${country.slug}/${weapon.slug}`}>
                  <span className="pg__list-title">{weapon.name}</span>
                  <span className="pg__list-desc">
                    {weapon.equipment_id
                      ? [weapon.service_branch, weapon.equipment_subcategory, weapon.service_status].filter(hasEquipmentDetail).join(' · ')
                      : 'Open dossier'}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}

        <p className="pg__note">
          {categoryNames.length > 0
            ? 'Select a listed system to open its research dossier. Additional systems and categories will be published as each review is completed.'
            : `Detailed weapon-system profiles for ${country.name} are being researched and will be published here as they are completed.`}
        </p>
      </div>
    </Page>
  )
}
