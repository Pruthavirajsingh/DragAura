import { Link, useParams } from 'react-router-dom'
import Page from '../components/Page.jsx'
import { COUNTRY_WEAPON_SECTIONS, getCountryBySlug } from '../data/weaponsCountries.js'
import './Weapons.css'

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
      lead="This page will hold the full dossier: role, variants, development history, key specs, strategic context, and source notes."
    >
      <div className="wd">
        <div className="wd__panel">
          <p className="wd__label">Country</p>
          <p className="wd__value">{country?.name || 'Unknown'}</p>
          <p className="wd__label">System</p>
          <p className="wd__value">{weapon?.name || weaponSlug?.replace(/-/g, ' ')}</p>
          <p className="wd__label">Status</p>
          <p className="wd__value">Research shell ready</p>
        </div>
        <p className="pg__note">This page is ready for a full dossier, including comparison hooks and source notes.</p>
        <Link className="pg__cta-btn" to={country ? `/weapons/${country.slug}` : '/weapons'}>Back to country</Link>
      </div>
    </Page>
  )
}
