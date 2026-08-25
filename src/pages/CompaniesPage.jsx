import { useState } from 'react'
import Page from '../components/Page.jsx'
import { COMPANY_COUNTRIES, getCompanyCountriesTotal } from '../data/companiesAtlas.js'
import './Companies.css'

function getCompanyBadgeText(name) {
  return name
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^A-Za-z0-9 ]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

function createCompanyLogoDataUrl(name, countryCode) {
  const initials = getCompanyBadgeText(name) || countryCode
  const hue = initials.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0) % 360
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" role="img" aria-label="${name}">
      <rect width="96" height="96" rx="18" fill="transparent"/>
      <circle cx="48" cy="48" r="38" fill="hsl(${hue} 72% 56%)" fill-opacity="0.16"/>
      <text x="48" y="57" text-anchor="middle" font-family="Arial, sans-serif" font-size="30" font-weight="800" fill="#f4f4f4">${initials}</text>
    </svg>
  `
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

function slugify(value) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase()
}

function getCompanyLogoPath(countrySlug, company) {
  const rank = String(company.rank).padStart(2, '0')
  return `/company-logos/${countrySlug}/${rank}-${slugify(company.name)}.webp`
}

function CompanyLogo({ countrySlug, company, countryCode }) {
  const [hasError, setHasError] = useState(false)
  const fallback = createCompanyLogoDataUrl(company.name, countryCode)
  const src = hasError ? fallback : getCompanyLogoPath(countrySlug, company)

  return (
    <img
      className="cp__logo"
      src={src}
      alt=""
      aria-hidden="true"
      onError={() => setHasError(true)}
    />
  )
}

function CompanyRow({ company, countrySlug, countryCode }) {
  return (
    <tr className="cp__row">
      <td className="cp__cell cp__cell--rank">#{String(company.rank).padStart(2, '0')}</td>
      <td className="cp__cell cp__cell--logo">
        <CompanyLogo countrySlug={countrySlug} company={company} countryCode={countryCode} />
      </td>
      <td className="cp__cell cp__cell--name">{company.name}</td>
      <td className="cp__cell cp__cell--summary">{company.summary}</td>
    </tr>
  )
}

function CountrySheet({ country, open, onToggle }) {
  return (
    <details className="cp__country" id={country.slug} open={open} onToggle={onToggle}>
      <summary className="cp__country-summary">
        <div className="cp__country-head">
          <div className="cp__country-copy">
            <div className="cp__flag-shell">
              <img className="cp__flag" src={country.flag} alt={`${country.name} flag`} loading="lazy" />
            </div>
            <div className="cp__country-text">
              <h2 className="cp__country-title">{country.name}</h2>
              <p className="cp__country-overview">{country.overview}</p>
            </div>
          </div>

          <span className="cp__country-toggle" aria-hidden="true">
            {open ? '⌄' : '›'}
          </span>
        </div>
      </summary>

      <div className="cp__sheet">
        <table className="cp__table">
          <thead>
            <tr>
              <th className="cp__th cp__th--rank">Rank</th>
              <th className="cp__th cp__th--logo">Logo</th>
              <th className="cp__th cp__th--name">Company</th>
              <th className="cp__th cp__th--summary">Summary</th>
            </tr>
          </thead>
          {country.sections.map((section) => (
            <tbody key={`${country.slug}-${section.title}`}>
              {section.companies.map((company) => (
                <CompanyRow
                  key={`${country.slug}-${section.title}-${company.rank}-${company.name}`}
                  company={company}
                  countrySlug={country.slug}
                  countryCode={country.cca2}
                />
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </details>
  )
}

export default function CompaniesPage() {
  const [activeCountrySlug, setActiveCountrySlug] = useState(COMPANY_COUNTRIES[0]?.slug ?? '')
  const totalCompanies = getCompanyCountriesTotal()
  const totalSections = COMPANY_COUNTRIES.reduce((sum, country) => sum + country.sections.length, 0)

  return (
    <Page
      eyebrow="Companies"
      title="Defense Tech Companies Atlas"
      path="/companies"
      lead="A spreadsheet-style directory of defense-tech companies, industrial primes, system integrators, and research-linked vendors. Each country is laid out like a clean sheet so the data can be scanned quickly without the noise of a card wall."
      wide
      centered
    >
      <div className="cp">
        <div className="cp__intro">
          <p className="cp__subnote">
            This format is built for scanning, sorting, and eventual export. Each country becomes a
            compact sheet with structured rows rather than a set of oversized cards.
          </p>
        </div>

        <div className="cp__controls">
          <label className="cp__picker-label" htmlFor="country-picker">
            Country
          </label>
          <select
            id="country-picker"
            className="cp__picker"
            value={activeCountrySlug}
            onChange={(event) => setActiveCountrySlug(event.target.value)}
          >
            {COMPANY_COUNTRIES.map((country) => (
              <option key={country.slug} value={country.slug}>
                {country.name}
              </option>
            ))}
          </select>
        </div>

        <div className="cp__summary">
          <div className="cp__summary-item">
            <span className="cp__summary-label">Countries loaded</span>
            <span className="cp__summary-value">{COMPANY_COUNTRIES.length}</span>
          </div>
          <div className="cp__summary-item">
            <span className="cp__summary-label">Companies indexed</span>
            <span className="cp__summary-value">{totalCompanies}</span>
          </div>
        </div>

        {COMPANY_COUNTRIES.map((country) => (
          <CountrySheet
            key={country.slug}
            country={country}
            open={country.slug === activeCountrySlug}
            onToggle={(event) => setActiveCountrySlug(event.currentTarget.open ? country.slug : '')}
          />
        ))}
      </div>
    </Page>
  )
}
