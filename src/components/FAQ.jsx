import { useState } from 'react'
import './FAQ.css'

const FAQS = [
  {
    q: 'What does DragAura do?',
    a: 'DragAura builds distributed AI compute infrastructure for India. Rather than concentrating AI capacity in a handful of large data centres, DragAura deploys dense compute nodes across existing buildings, telecom towers, and industrial campuses, bringing AI inference capacity closer to the cities and industries that need it.',
  },
  {
    q: 'What is the difference between AI training and AI inference?',
    a: 'Training is the process of building an AI model. It requires massive, concentrated compute and happens once. Inference is the process of running that model in response to real-world requests, which happens continuously and at scale. DragAura focuses on inference, where latency, geographic distribution, and data residency requirements are fundamentally different from training.',
  },
  {
    q: "Why can't India's existing data centres meet the coming demand?",
    a: "India's installed data centre capacity stood at 1.26 gigawatts in early 2025. Conservative projections require 9.2 gigawatts by 2030. Building that capacity through large hyperscale campuses requires grid connections that take 30 to 36 months to secure, transmission infrastructure that does not yet exist, and cooling water in regions where water is already constrained. A distributed approach bypasses each of these bottlenecks by leveraging existing connections across many smaller sites.",
  },
  {
    q: 'What is edge AI inference and why does it matter?',
    a: 'Edge AI inference means running AI models on hardware located close to the point of demand, rather than routing requests to a central data centre. Cloud inference pipelines accumulate 800 to 2,400 milliseconds of response time. Edge inference on local hardware delivers results in 5 to 20 milliseconds. For autonomous systems, industrial quality control, or real-time decision support, that difference determines whether the product works at all.',
  },
  {
    q: 'Is DragAura raising investment?',
    a: 'Yes. DragAura is currently raising its pre-seed round focused on distributed AI compute infrastructure in India. To learn more or get in touch, reach us at investment@dragaura.in.',
  },
  {
    q: 'Where can I learn more?',
    a: 'The Insights section publishes analysis on AI infrastructure, edge compute, and the state of India\'s AI stack. The Infrastructure Brief details our thesis and approach and is available on request.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section className="faq" aria-label="Frequently asked questions">
      <div className="faq__inner">
        <p className="faq__eyebrow">FAQ</p>
        <h2 className="faq__heading">Common Questions</h2>
        <div className="faq__list">
          {FAQS.map((item, i) => (
            <div key={i} className={`faq__item${open === i ? ' faq__item--open' : ''}`}>
              <button
                className="faq__question"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span>{item.q}</span>
                <span className="faq__icon" aria-hidden="true">{open === i ? '−' : '+'}</span>
              </button>
              {open === i && (
                <p className="faq__answer">{item.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
