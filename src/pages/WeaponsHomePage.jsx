import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Page from '../components/Page.jsx'
import { GROUPED_COUNTRIES, WEAPONS_COUNTRY_INDEX } from '../data/weaponsCountries.js'
import './Weapons.css'

function CountryCard({ country, priority = false }) {
  const cardRef = useRef(null)

  useLayoutEffect(() => {
    const card = cardRef.current
    const grid = card?.parentElement
    if (!card || !grid) return undefined

    let animationFrame
    let active = true

    const measure = () => {
      if (!active) return

      const gridStyles = window.getComputedStyle(grid)
      const rowHeight = Number.parseFloat(gridStyles.gridAutoRows) || 4
      const cardGap = Number.parseFloat(gridStyles.columnGap) || 14
      const cardHeight = card.getBoundingClientRect().height
      const rowSpan = Math.ceil((cardHeight + cardGap) / rowHeight)

      card.style.gridRowEnd = `span ${rowSpan}`
    }

    const scheduleMeasurement = () => {
      if (!active) return
      window.cancelAnimationFrame(animationFrame)
      animationFrame = window.requestAnimationFrame(measure)
    }

    const resizeObserver = new ResizeObserver(scheduleMeasurement)
    resizeObserver.observe(card)
    measure()

    document.fonts?.ready.then(scheduleMeasurement)

    return () => {
      active = false
      window.cancelAnimationFrame(animationFrame)
      resizeObserver.disconnect()
    }
  }, [])

  return (
    <Link
      ref={cardRef}
      className={`wp__card${country.firepowerRank && country.firepowerRank <= 25 ? ' wp__card--top25' : ''}`}
      to={`/weapons/${country.slug}`}
    >
      <div className="wp__flag-shell" style={{ backgroundColor: country.flagBackground }}>
        <img
          className="wp__flag"
          src={country.flag}
          alt={`${country.name} flag`}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
        />
      </div>
      <div className="wp__card-copy">
        <h3 className="wp__country">{country.name}</h3>
        <p className="wp__country-meta">
          {WEAPONS_COUNTRY_INDEX[country.slug]
            ? `DragAura Index #${WEAPONS_COUNTRY_INDEX[country.slug]}`
            : 'DragAura Index pending'}
        </p>
      </div>
    </Link>
  )
}

export default function WeaponsHomePage() {
  return (
    <Page
      eyebrow="Weapons"
      title="Weapons Research Atlas"
      path="/weapons"
      lead="A structured atlas of military capability by country, built for fast discovery, careful reading, and deeper research."
      wide
    >
      <div className="wp">
        <div className="wp__intro">
          <p className="wp__subnote">
            Tap a country card to explore its weapons systems and read the research details.
          </p>
        </div>

        {GROUPED_COUNTRIES.map((group, groupIndex) => (
          <section key={group.continent} className="wp__group">
            <div className="wp__group-head">
              <h2 className="wp__group-title">{group.continent}</h2>
              <p className="wp__group-sub">{group.countries.length} countries</p>
            </div>

            <div className="wp__grid">
              {group.countries.map((country, countryIndex) => (
                <CountryCard
                  key={country.slug}
                  country={country}
                  priority={groupIndex === 0 && countryIndex < 3}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </Page>
  )
}
