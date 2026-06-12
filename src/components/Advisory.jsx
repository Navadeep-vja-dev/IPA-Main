import { useState, useEffect, useRef } from 'react'

import AdvisoryProcessDiagram from './AdvisoryProcessDiagram'

const services = [
  'Strategy & Transformation Advisory',
  'Infrastructure & Energy Market Strategy',
  'Cross-Border Investment & Partnerships',
  'Public-Private Partnerships (PPP) & Transaction Advisory',
  'Economic Policy & Institutional Development',
]

function Advisory() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.2, rootMargin: '-50px 0px' }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="advisory" id="advisory" ref={sectionRef}>
      <div className="sec-header">
        <div
          className={`sec-eyebrow section-animate ${isVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '0s' }}
        >
          IPA Advisory LLC
        </div>
        <h2
          className={`section-animate ${isVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '0.1s' }}
        >
          Dubai, <span className="gradient-text">United Arab Emirates</span>
        </h2>
        <p
          className={`section-animate ${isVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '0.2s' }}
        >
          A strategy-led advisory firm supporting governments, investors and enterprises in navigating complex economic and infrastructure landscapes across the Middle East, Asia and global growth markets.
        </p>
      </div>

      <div className="advisory-content">
        <div
          className={`advisory-main section-animate ${isVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '0.3s' }}
        >
          <p>
            We partner with decision-makers at pivotal moments — shaping policy, enabling investment and driving transformational initiatives that create long-term value. Our work combines rigorous analysis, market insight and execution-focused strategy to help clients move from vision to measurable impact.
          </p>
        </div>

        <div
          className={`advisory-services section-animate ${isVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '0.4s' }}
        >
          <h3>What We Do</h3>
          <ul>
            {services.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <div
          className={`advisory-details section-animate ${isVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '0.5s' }}
        >
          <p>
            IPA Advisory delivers independent thinking, data-driven insights and collaborative leadership to address today's most complex challenges — from sustainable infrastructure and innovation ecosystems to international economic cooperation.
          </p>
        </div>

        <div
          className={`advisory-approach section-animate ${isVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '0.6s' }}
        >
          <h3>Our Approach</h3>
          <p>
            We believe impactful advisory is built on clarity, credibility and execution. By aligning policy vision with commercial realities, we help clients unlock growth, strengthen resilience and accelerate strategic outcomes.
          </p>
        </div>

        <div
          className={`advisory-footer section-animate ${isVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '0.7s' }}
        >
          <div className="advisory-meta">
            <div className="advisory-meta-item">
              <span className="advisory-meta-label">Headquarters</span>
              <span className="advisory-meta-value">Dubai, UAE</span>
            </div>
            <div className="advisory-meta-item">
              <span className="advisory-meta-label">Engagements</span>
              <span className="advisory-meta-value">Middle East | India | Europe | Global Emerging Markets</span>
            </div>
          </div>
        </div>
      </div>

      <AdvisoryProcessDiagram />
    </section>
  )
}

export default Advisory
