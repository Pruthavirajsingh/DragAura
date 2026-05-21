import { useEffect, useRef, useState } from 'react'
import './ScrollReveal.css'
import DemandChart from './DemandChart.jsx'
import ProductCarousel from './ProductCarousel.jsx'

const STATS = [
  { value: '10 GW',  label: 'AI compute demand\nin India by 2030' },
  { value: '10×',    label: 'Power density of AI\nvs. traditional cloud' },
  { value: '5+ yrs', label: 'Average grid connection\ndelay for hyperscale' },
]

const CONTENT = [
  { type: 'text', text: "The AI companies got the model right." },
  { type: 'text', text: "They got the infrastructure assumption wrong." },
  { type: 'text', text: "Training an AI requires massive compute in one place. That part, they solved." },
  { type: 'text', text: "Running it for a billion users, in real time, across a country, requires something entirely different." },
  { type: 'text', text: "It requires compute everywhere." },
  { type: 'text', text: "India is building data centers that look like the ones in Virginia and Oregon." },
  { type: 'chart' },
  { type: 'text', text: "That is the wrong answer for a country with an uneven grid, concentrated infrastructure, and AI adoption accelerating faster than the power sector can respond." },
  { type: 'text', text: "The next layer of AI infrastructure in India will not be bigger warehouses." },
  { type: 'text', text: "It will be distributed. Embedded in buildings, campuses, and towers. Closer to the people using it." },
  { type: 'text', text: "That is what DragAura is building." },
  { type: 'stats' },
]

function Line({ text }) {
  const ref = useRef(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setRevealed(true) },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    )
    observer.observe(el)

    const update = () => {
      const rect = el.getBoundingClientRect()
      const elCenter = rect.top + rect.height / 2
      const dist = Math.abs(elCenter - window.innerHeight * 0.5)
      const range = window.innerHeight * 0.52
      el.style.setProperty('--spot', Math.max(0.5, 1 - dist / range))
    }

    window.addEventListener('scroll', update, { passive: true })
    update()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
    }
  }, [])

  return (
    <p ref={ref} className={`line${revealed ? ' line--on' : ''}`}>
      {text}
    </p>
  )
}

function Stats() {
  const ref = useRef(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setRevealed(true) },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`stats${revealed ? ' stats--on' : ''}`}>
      {STATS.map((s, i) => (
        <div key={i} className="stats__item" style={{ '--si': i }}>
          <span className="stats__value">{s.value}</span>
          <span className="stats__label">{s.label}</span>
        </div>
      ))}
    </div>
  )
}

function Brand() {
  const ref = useRef(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setRevealed(true) },
      { threshold: 0.05 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const words = ['Drag', 'Aura']
  let charIndex = 0

  return (
    <div ref={ref} className={`brand${revealed ? ' brand--on' : ''}`}>
      {words.map((word) => (
        <div key={word} className="brand__line">
          {word.split('').map((char) => {
            const i = charIndex++
            return (
              <span key={i} className="brand__char" style={{ '--i': i }}>
                {char}
              </span>
            )
          })}
        </div>
      ))}
    </div>
  )
}

export default function ScrollReveal() {
  return (
    <div className="page">
      <div className="vignette" />
      <div className="spacer" />
      <main className="content">
        {CONTENT.map((item, i) =>
          item.type === 'chart' ? <DemandChart key={i} /> :
          item.type === 'stats' ? <Stats key={i} /> :
          <Line key={i} text={item.text} />
        )}
        <Brand />
        <ProductCarousel />
      </main>
    </div>
  )
}
