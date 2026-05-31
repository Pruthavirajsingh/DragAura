import { useEffect } from 'react'
import { useTransitionNavigate } from '../hooks/useTransitionNavigate.js'
import { useSEO } from '../hooks/useSEO.js'
import './BriefPage.css'

const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452H17.21v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.987V9h3.102v1.561h.046c.432-.82 1.49-1.682 3.067-1.682 3.28 0 3.885 2.159 3.885 4.966v6.607zM5.337 7.433a1.8 1.8 0 1 1 0-3.601 1.8 1.8 0 0 1 0 3.601zM6.956 20.452H3.716V9h3.24v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const TwitterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)

const PARAGRAPHS = [
  "DragAura is a distributed AI compute network designed to extend infrastructure capacity beyond centralized hyperscale data centers.",
  "The platform deploys modular edge compute nodes across existing physical infrastructure, including telecom sites, commercial buildings, campuses, and residential clusters, creating a geographically distributed layer optimized for AI inference workloads.",
  "The architecture is designed to address a growing infrastructure constraint emerging across the AI industry: power density and compute proximity.",
  "Modern AI systems require significantly higher electricity, cooling, and bandwidth capacity than traditional cloud workloads, while centralized hyperscale expansion faces increasing delays from land acquisition, grid access, transmission upgrades, and cooling infrastructure requirements.",
  "This challenge is particularly relevant in India, where data center demand is projected to approach nearly 10 GW this decade alongside rapidly increasing AI adoption across enterprise, public infrastructure, and real-time applications.",
  "DragAura distributes compute closer to demand centers instead of concentrating it into single high-density campuses.",
  "By orchestrating workloads across smaller geographically distributed nodes, the network is designed to reduce localized grid stress, improve inference latency, accelerate infrastructure deployment, and enable more scalable AI compute expansion across urban environments.",
  "The long-term vision is to establish a distributed sovereign compute layer for India's AI economy.",
]

export default function BriefPage() {
  const navigateTo = useTransitionNavigate()

  useEffect(() => { window.scrollTo(0, 0) }, [])

  useSEO({
    title: 'Infrastructure Brief',
    description: 'Read the DragAura infrastructure thesis: why centralized AI cannot sustain India\'s growth, and what a distributed compute layer changes.',
    path: '/brief',
  })

  return (
    <div className="bp">
      {/* Back */}
      <button className="bp__back" onClick={() => navigateTo('/')}>← Back</button>

      <div className="bp__inner">
        {/* Header */}
        <div className="bp__header">
          <h1 className="bp__heading">Product Brief: DragAura V1.0</h1>
          <div className="bp__rule" />
        </div>

        {/* Body */}
        <div className="bp__body">
          {PARAGRAPHS.map((p, i) => (
            <>
              <p key={i} className="bp__para">{p}</p>
              {i === 4 && (
                <blockquote key="pullquote" className="bp__pullquote">
                  Nearly 10 GW of AI compute demand projected in India by end of decade, while grid connection timelines stretch to 5 years or more.
                </blockquote>
              )}
            </>
          ))}
        </div>

        {/* CTA */}
        <div className="bp__cta-section">
          <div className="bp__cta-rule" />
          <p className="bp__cta-context">Currently raising pre-seed round · Distributed AI compute infrastructure, India</p>
          <button className="bp__cta-btn" onClick={() => navigateTo('/invest')}>
            Connect for Investment
          </button>
          <p className="bp__follow-label">Stay connected, follow our journey</p>
          <div className="bp__socials">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
               className="bp__social-link" aria-label="LinkedIn">
              <LinkedInIcon />
              <span>LinkedIn</span>
            </a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer"
               className="bp__social-link" aria-label="X / Twitter">
              <TwitterIcon />
              <span>X / Twitter</span>
            </a>
          </div>
          <p className="bp__brand">DragAura</p>
        </div>
      </div>

      {/* Full-width image — pure visual, no overlay */}
      <div className="bp__end">
        <div className="bp__end-fade" />
        <img
          src="/images/Brief Page Banner.webp"
          alt="DragAura compute node"
          className="bp__end-img"
        />
      </div>
    </div>
  )
}
