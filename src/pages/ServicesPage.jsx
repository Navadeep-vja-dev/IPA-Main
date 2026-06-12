import {
  Navigation,
  Footer,
  ServiceEcosystemMap,
  TrustBar,
  SectionDivider,
  AnimateOnScroll,
  CTA,
} from '../components'

const services = [
  {
    id: 1,
    title: 'Strategic, Board-Level & Government Advisory',
    description: 'Trusted counsel for governments, institutions & leaders navigating complex strategic challenges.',
    slug: 'strategic-advisory',
  },
  {
    id: 2,
    title: 'Management Consulting & Business Advisory',
    description: 'Business transformation, performance improvement & sustainable growth strategies.',
    slug: 'management-consulting',
  },
  {
    id: 3,
    title: 'Financial Advisory & Corporate Finance',
    description: 'Strategic financial insight for value creation, capital structure & growth.',
    slug: 'financial-advisory',
  },
  {
    id: 4,
    title: 'Family Office, UHNW & Private Advisory',
    description: 'Legacy planning, succession & private institutional structures for principals.',
    slug: 'family-office',
  },
  {
    id: 5,
    title: 'Corporate Governance, Ethics & Compliance',
    description: 'Governance frameworks, integrity systems and institutional accountability.',
    slug: 'governance-compliance',
  },
  {
    id: 6,
    title: 'Investment, Economic & Development Advisory',
    description: 'Strategic investment, sector growth & national development priorities.',
    slug: 'investment-development',
  },
  {
    id: 7,
    title: 'Technology, Digital & Innovation Advisory',
    description: 'Digital transformation, AI strategy & future-ready institutions.',
    slug: 'tech-innovation',
  },
  {
    id: 8,
    title: 'Crisis, Reputation & Special Situations',
    description: 'High-stakes, sensitive and time-critical mandates requiring discretion.',
    slug: 'crisis-advisory',
  },
  {
    id: 9,
    title: 'International & Cross-Border Advisory',
    description: 'Global expansion, foreign investment & international partnerships.',
    slug: 'cross-border',
  },
  {
    id: 10,
    title: 'Research, Thought Leadership & Knowledge',
    description: 'Insight-driven research supporting strategy, policy & decision-making.',
    slug: 'research-advisory',
  },
]

const differentiators = [
  {
    title: 'Principal-Led Engagement',
    description: 'Senior partners directly oversee and execute all mandates, ensuring top-tier attention.',
  },
  {
    title: 'Institutional Expertise',
    description: 'Deep experience working within complex government and corporate frameworks.',
  },
  {
    title: 'Confidentiality & Discretion',
    description: 'Highest standards of privacy for sensitive sovereign and corporate matters.',
  },
  {
    title: 'Strategic Impact',
    description: 'Focus on delivering measurable, long-term value rather than theoretical advice.',
  },
  {
    title: 'Global & Regional Depth',
    description: 'International best practices with profound local and regional nuance.',
  },
]

function ServicesPage({ navigate }) {
  return (
    <div className="page-shell services-page-premium">
      <div className="glow glow-1"></div>
      <div className="glow glow-2"></div>
      <Navigation navigate={navigate} />

      <section className="page-hero-premium page-hero-premium--image">
        <div
          className="page-hero-bg"
          style={{ backgroundImage: 'url(/optimized/services-hero.webp)' }}
        />
        <div className="page-hero-overlay" />
        <div className="page-hero-mesh" aria-hidden="true" />
        <div className="page-hero-inner page-hero-inner--split">
          <div className="page-hero-content">
            <AnimateOnScroll animation="fade-up">
              <span className="hero-label">Our Services</span>
              <h1>
                Strategic Advisory &<br />
                Consulting Services
              </h1>
              <p>
                Empowering leaders, institutions, and nations with strategic foresight,
                operational excellence, and transformative growth strategies.
              </p>
              <div className="page-hero-stats">
                <div className="page-hero-stat">
                  <span className="stat-value">10</span>
                  <span className="stat-text">Advisory Disciplines</span>
                </div>
                <div className="page-hero-stat">
                  <span className="stat-value">500+</span>
                  <span className="stat-text">Client Organizations</span>
                </div>
                <div className="page-hero-stat">
                  <span className="stat-value">15+</span>
                  <span className="stat-text">Years Experience</span>
                </div>
              </div>
              <div className="page-hero-actions">
                <button type="button" className="btn-p btn-with-arrow" onClick={() => navigate('/contact')}>
                  Schedule a Consultation
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
                <button type="button" className="btn-s" onClick={() => document.getElementById('disciplines')?.scrollIntoView({ behavior: 'smooth' })}>
                  Explore Disciplines
                </button>
              </div>
            </AnimateOnScroll>
          </div>
          <AnimateOnScroll animation="fade-left" delay={150}>
            <div className="page-hero-visual">
              <img
                src="/optimized/services-hero.webp"
                alt="Professional advisory meeting"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <TrustBar />
      <SectionDivider variant="gold" />

      <section className="page-section">
        <span className="page-section-watermark">01</span>
        <div className="page-section-container">
          <AnimateOnScroll animation="fade-up">
            <div className="page-section-header">
              <span className="sec-eyebrow">About Our Advisory</span>
              <h2>Overview</h2>
              <p>
                IPA Advisory LLC provides comprehensive advisory services designed to solve complex challenges
                across government, corporate, and private mandates. We partner with leadership teams to drive
                sustainable value, optimize organizational structures, and navigate market disruptions with
                confidence. Our approach combines data-driven insights with practical implementation to ensure
                your organization stays ahead of the curve.
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <SectionDivider />

      <section className="page-section page-section--alt">
        <span className="page-section-watermark">02</span>
        <div className="page-section-container">
          <AnimateOnScroll animation="fade-up">
            <div className="page-section-header">
              <span className="sec-eyebrow">Service Ecosystem</span>
              <h2>
                Integrated <span className="gradient-text">Advisory Network</span>
              </h2>
              <p>Strategic and specialized capabilities connected through a unified advisory framework.</p>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fade-up" delay={150}>
            <ServiceEcosystemMap />
          </AnimateOnScroll>
        </div>
      </section>

      <SectionDivider variant="cyan" />

      <section className="page-section" id="disciplines">
        <span className="page-section-watermark">03</span>
        <div className="page-section-container">
          <AnimateOnScroll animation="fade-up">
            <div className="page-section-header">
              <span className="sec-eyebrow">Our Advisory Services</span>
              <h2>
                10 Specialized <span className="gradient-text">Disciplines</span>
              </h2>
              <p>Comprehensive advisory across strategic, financial, and institutional mandates.</p>
            </div>
          </AnimateOnScroll>
          <div className="disciplines-grid-premium">
            {services.map((service, index) => (
              <AnimateOnScroll key={service.id} animation="fade-up" delay={80 + index * 50}>
                <div
                  className="discipline-card-premium"
                  role="button"
                  tabIndex={0}
                  onClick={() => navigate(`/services/${service.slug}`)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      navigate(`/services/${service.slug}`)
                    }
                  }}
                >
                  <span className="discipline-number">{String(service.id).padStart(2, '0')}</span>
                  <div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <div className="discipline-arrow">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="gold" />

      <section className="page-section page-section--alt">
        <span className="page-section-watermark">04</span>
        <div className="page-section-container">
          <div className="split-content-premium">
            <AnimateOnScroll animation="fade-right">
              <div className="split-image-premium">
                <img src="/why_ipa_service.png" alt="IPA Advisory" loading="lazy" decoding="async" />
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll animation="fade-left" delay={100}>
              <div className="split-text-block">
                <span className="sec-eyebrow">Our Differentiators</span>
                <h2>Why Partner with IPA Advisory?</h2>
                <p>
                  We bring a bespoke lens to every engagement, ensuring discretion,
                  strategic impact, and long-term value creation.
                </p>
                <ul className="why-points-premium">
                  {differentiators.map((diff) => (
                    <li key={diff.title}>
                      <svg className="check-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                      <div>
                        <h4>{diff.title}</h4>
                        <p>{diff.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <SectionDivider />
      <CTA navigate={navigate} />
      <Footer navigate={navigate} />
    </div>
  )
}

export default ServicesPage
