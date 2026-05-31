import { useEffect } from 'react'
import { useTransitionNavigate } from '../hooks/useTransitionNavigate.js'
import { useSEO } from '../hooks/useSEO.js'
import './InvestPage.css'

const STATS = [
  { value: '7.9 GW', label: 'India compute supply gap by 2030' },
  { value: '35%',    label: 'AI inference CAGR, fastest growing workload' },
  { value: '600K+',  label: 'Telecom towers as ready deployment substrate' },
  { value: '30–36',  label: 'Months for a new hyperscale grid connection' },
]

const WORKLOADS = [
  { name: 'AI Inference & RAG',         note: '35% CAGR · Fastest growing compute category globally' },
  { name: 'Enterprise Automation',      note: 'Real-time decision systems requiring sub-20ms response' },
  { name: 'Sovereign Data Processing',  note: 'Policy-driven · Data residency requirements accelerating' },
  { name: 'Industrial Edge AI',         note: 'Quality control, predictive maintenance, logistics' },
]

const VALUE_PROPS = [
  {
    who: 'AI Companies & Enterprises',
    body: 'Low-latency inference capacity deployed across India without waiting 30 months for a new grid connection. Workloads routed to the nearest available node, reducing round-trip from 800–2,400ms to under 20ms.',
  },
  {
    who: 'Government & Public Sector',
    body: 'A sovereign compute layer that keeps sensitive data within Indian jurisdiction. Directly supports the IndiaAI Mission\'s distributed infrastructure goals beyond the four-metro concentration.',
  },
  {
    who: 'Building & Tower Owners',
    body: 'Existing grid connections become productive assets. DragAura installs, operates, and maintains compute infrastructure at partner sites, generating new revenue from capacity that was already paid for.',
  },
  {
    who: 'Investors',
    body: 'A capital-efficient model that deploys against existing infrastructure rather than building greenfield sites. Each node adds incremental revenue without the 30-month timeline of a traditional data center.',
  },
]

const SEED_USE = [
  'First pilot deployment, 10-node distributed fleet across 3 cities',
  'Orchestration software, the scheduling and routing layer that makes nodes behave as a single cloud',
  'Anchor customer acquisition, signed enterprise pilots before broader fleet expansion',
  'Site partnership development, telecom tower and commercial building agreements',
  'Core team, infrastructure engineering, operations, and enterprise sales',
]

const RISKS = [
  {
    risk: 'Enterprise adoption speed',
    note: 'Mitigated through anchor pilots with committed customers before scaling the fleet.',
  },
  {
    risk: 'Technical reliability at scale',
    note: 'Staged rollout with measurable uptime benchmarks at each deployment phase.',
  },
  {
    risk: 'Regulatory environment',
    note: "India's data localisation trend is a tailwind, not a headwind, distributed sovereign compute is what policy increasingly requires.",
  },
  {
    risk: 'Hardware supply chain',
    note: 'Compute hardware sourcing diversified across multiple vendors to reduce single-supplier dependency.',
  },
]

export default function InvestPage() {
  const navigateTo = useTransitionNavigate()
  useEffect(() => { window.scrollTo(0, 0) }, [])

  useSEO({
    title: 'Invest',
    description: 'DragAura is raising its pre-seed round to build distributed AI compute infrastructure across India. Read the investment thesis.',
    path: '/invest',
  })

  return (
    <div className="iv">
      <button className="iv__back" onClick={() => navigateTo('/')}>← Back</button>

      <div className="iv__inner">

        {/* Header */}
        <div className="iv__header">
          <p className="iv__eyebrow">Pre-Seed Round · DragAura</p>
          <h1 className="iv__heading">The Investment Thesis</h1>
          <div className="iv__rule" />
        </div>

        {/* Hook */}
        <p className="iv__hook">
          India's AI adoption is accelerating faster than its power sector can respond. The infrastructure required to serve that demand, low-latency, geographically distributed, data-resident, does not yet exist. DragAura is building it.
        </p>

        {/* Stats */}
        <div className="iv__stats">
          {STATS.map((s, i) => (
            <div key={i} className="iv__stat">
              <span className="iv__stat-value">{s.value}</span>
              <span className="iv__stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Section: The Problem */}
        <div className="iv__section">
          <p className="iv__section-eyebrow">The Problem</p>
          <h2 className="iv__section-heading">The hyperscaler model does not work for India</h2>
          <p className="iv__para">India's installed data center capacity stood at 1.26 gigawatts in early 2025. Conservative projections require 9.2 gigawatts by 2030. The gap is not being closed by existing plans.</p>
          <p className="iv__para">Building that capacity through large hyperscale campuses requires grid connections that take 30 to 36 months to secure, transmission infrastructure that does not yet exist, and cooling water in regions where water is already constrained. Over $60 billion in foreign AI infrastructure has entered India between 2019 and 2024, yet the compute remains concentrated in four metros, inaccessible to the industries and cities where AI adoption is actually growing.</p>
          <blockquote className="iv__pullquote">
            DragAura is not built to replace hyperscale data centers. Training still needs them. But running AI at national scale, at the latency and reach India's economy demands, does not.
          </blockquote>
        </div>

        {/* Section: The Unlock */}
        <div className="iv__section">
          <p className="iv__section-eyebrow">The Unlock</p>
          <h2 className="iv__section-heading">India already has the substrate</h2>
          <p className="iv__para">India has over 600,000 telecom towers, 1.4 million commercial buildings, and 37 designated Smart Cities, each with existing grid connections, structural capacity, and physical presence in the cities and industrial corridors where AI demand is growing.</p>
          <p className="iv__para">DragAura deploys modular compute nodes across this existing infrastructure. No new transmission lines. No 30-month interconnection queue. No single point of failure. Each node adds capacity incrementally, coordinated through a fleet orchestration layer that routes inference workloads based on latency, availability, and data residency requirements.</p>
          <p className="iv__para">The deployment model is capital-efficient by design: we are not building the infrastructure, we are activating it.</p>
        </div>

        {/* Section: Workloads */}
        <div className="iv__section">
          <p className="iv__section-eyebrow">Target Workloads</p>
          <h2 className="iv__section-heading">Best suited for workloads that need to be close</h2>
          <p className="iv__para">DragAura targets workloads that benefit from geographic distribution, low latency, and data residency, the workloads hyperscale cannot serve fast enough or close enough.</p>
          <div className="iv__workloads">
            {WORKLOADS.map((w, i) => (
              <div key={i} className="iv__workload">
                <span className="iv__workload-name">{w.name}</span>
                <span className="iv__workload-note">{w.note}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Value Props */}
        <div className="iv__section">
          <p className="iv__section-eyebrow">Who Benefits</p>
          <h2 className="iv__section-heading">Value across the ecosystem</h2>
          <div className="iv__props">
            {VALUE_PROPS.map((v, i) => (
              <div key={i} className="iv__prop">
                <p className="iv__prop-who">{v.who}</p>
                <p className="iv__prop-body">{v.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Use of Funds */}
        <div className="iv__section">
          <p className="iv__section-eyebrow">Use of Pre-Seed Round</p>
          <h2 className="iv__section-heading">What we are building with this capital</h2>
          <ul className="iv__funds">
            {SEED_USE.map((item, i) => (
              <li key={i} className="iv__fund-item">{item}</li>
            ))}
          </ul>
        </div>

        {/* Section: Risks */}
        <div className="iv__section">
          <p className="iv__section-eyebrow">Risks</p>
          <h2 className="iv__section-heading">What we are watching closely</h2>
          <p className="iv__para">DragAura is a new infrastructure model. We are approaching it with staged pilots and measurable milestones at each phase.</p>
          <div className="iv__risks">
            {RISKS.map((r, i) => (
              <div key={i} className="iv__risk">
                <p className="iv__risk-name">{r.risk}</p>
                <p className="iv__risk-note">{r.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="iv__cta">
          <div className="iv__cta-rule" />
          <p className="iv__cta-statement">The demand is real.<br />The gap is widening.<br />The infrastructure window is open now.</p>
          <p className="iv__cta-sub">Currently raising pre-seed round · Distributed AI compute infrastructure, India</p>
          <a href="mailto:investment@dragaura.in" className="iv__cta-btn">
            Connect with Us
          </a>
          <p className="iv__cta-email">
            <a href="mailto:investment@dragaura.in" className="iv__email-link">investment@dragaura.in</a>
            &nbsp;·&nbsp;
            <a href="mailto:info@dragaura.in" className="iv__email-link">info@dragaura.in</a>
          </p>
          <p className="iv__brand">DragAura</p>
        </div>

      </div>
    </div>
  )
}
