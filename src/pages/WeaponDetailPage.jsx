import { Link, useParams } from 'react-router-dom'
import Page from '../components/Page.jsx'
import { COUNTRY_WEAPON_SECTIONS, getCountryBySlug } from '../data/weaponsCountries.js'
import './Weapons.css'
import { hasEquipmentDetail } from '../data/equipmentPresentation.js'

const CATALOGUE_FIELDS = [
  ['service_branch', 'Service branch'], ['operating_domain', 'Operating domain'],
  ['equipment_category', 'Category'], ['equipment_subcategory', 'Subcategory'],
  ['platform_family', 'Platform family'], ['variant', 'Variant'], ['role', 'Role'],
  ['origin_country', 'Origin country'], ['developer', 'Developer'], ['manufacturer', 'Manufacturer'],
  ['acquisition_type', 'Acquisition type'], ['service_status', 'Service status'],
  ['acquisition_status', 'Acquisition status'], ['first_induction_year', 'First induction year'],
  ['retirement_year', 'Retirement year'], ['expected_induction_year', 'Expected induction year'],
]

export default function WeaponDetailPage() {
  const { countrySlug, weaponSlug } = useParams()
  const country = getCountryBySlug(countrySlug)
  const sections = COUNTRY_WEAPON_SECTIONS[countrySlug] || {}
  const weapon = Object.values(sections).flat().find((item) => item.slug === weaponSlug)

  return (
    <Page
      eyebrow="Weapons"
      title={country ? `${country.name} / ${weapon?.name || weaponSlug?.replace(/-/g, ' ')}` : 'Weapon detail'}
      path={`/weapons/${countrySlug}/${weaponSlug}`}
      lead={weapon?.equipment_id
        ? `${weapon.service_branch} · ${weapon.operating_domain} · ${weapon.equipment_subcategory}`
        : 'This page will hold the full dossier: role, variants, development history, key specs, strategic context, and source notes.'}
    >
      <div className="wd">
        <div className="wd__panel">
          <p className="wd__label">Country</p>
          <p className="wd__value">{country?.name || 'Unknown'}</p>
          <p className="wd__label">System</p>
          <p className="wd__value">{weapon?.name || weaponSlug?.replace(/-/g, ' ')}</p>
          {weapon?.equipment_id ? (
            <>
              <dl className="wd__catalogue">
                {CATALOGUE_FIELDS.filter(([key]) => hasEquipmentDetail(weapon[key])).map(([key, label]) => (
                  <div key={key}>
                    <dt className="wd__label">{label}</dt>
                    <dd className="wd__value">{weapon[key]}</dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <>
              <p className="wd__label">Status</p>
              <p className="wd__value">Research shell ready</p>
            </>
          )}
        </div>
        <Link className="pg__cta-btn" to={country ? `/weapons/${country.slug}` : '/weapons'}>Back to country</Link>
      </div>
    </Page>
  )
}
