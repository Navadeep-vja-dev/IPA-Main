import { useState, useEffect } from 'react'
import {
  Navigation,
  Footer,
  Team,
  TrustBar,
  SectionDivider,
  AnimateOnScroll,
} from '../components'

const heroImages = [
  '/why-ipa/pillar-strategic.jpg',
  '/why-ipa/pillar-financial.jpg',
  '/why-ipa/pillar-infrastructure.jpg',
  '/why-ipa/pillar-tech.jpg',
]

const FOUNDATION = [
  {
    title: 'Our Mission',
    text: 'To deliver excellence in advisory services through integrity and expertise, empowering businesses to thrive in complex global markets.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <circle cx="12" cy="12" r="6"></circle>
        <circle cx="12" cy="12" r="2"></circle>
      </svg>
    ),
  },
  {
    title: 'Our Vision',
    text: 'To be the global leader in strategic consulting, recognized for our impact, innovation, and unwavering commitment to client success.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>
      </svg>
    ),
  },
  {
    title: 'Our Values',
    text: 'Integrity, Professionalism, Innovation, and Client-centricity are the pillars that support everything we do.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        <path d="M9 12l2 2 4-4"></path>
      </svg>
    ),
  },
]

const VALUES = [
  { title: 'Integrity and Discretion', text: 'Upholding the highest ethical standards with complete confidentiality in all client engagements.' },
  { title: 'Excellence in Execution', text: 'Delivering superior results through meticulous planning, rigorous analysis, and flawless implementation.' },
  { title: 'Independent Strategic Judgment', text: "Providing unbiased, objective counsel free from conflicts of interest to serve our clients' best interests." },
  { title: 'Institutional Impact', text: 'Creating lasting, measurable value that transforms organizations and drives sustainable growth.' },
  { title: 'Long-term Partnerships', text: 'Building enduring relationships based on trust, mutual respect, and shared commitment to success.' },
]

const CLIENTS = [
  { num: '01', title: 'Sovereign Entities', text: 'Navigating geopolitical complexities and long-term economic stewardship for nations.' },
  { num: '02', title: 'Multinational Corporations', text: 'Strategic expansion and risk management for global market leaders across jurisdictions.' },
  { num: '03', title: 'Financial Institutions', text: 'Optimizing capital structures and regulatory compliance in dynamic global markets.' },
  { num: '04', title: 'Private Equity Firms', text: 'Due diligence, portfolio optimization, and value creation strategies for investors.' },
  { num: '05', title: 'Family Offices', text: 'Multi-generational wealth preservation and bespoke advisory for private principals.' },
]

function AboutPage({ navigate }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="page-shell about-page-premium">
      <div className="glow glow-1"></div>
      <div className="glow glow-2"></div>
      <Navigation navigate={navigate} />

      <section className="page-hero-premium page-hero-premium--slideshow">
        {heroImages.map((img, index) => (
          <div
            key={img}
            className={`page-hero-bg ${index === currentImageIndex ? 'active' : ''}`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}
        <div className="page-hero-overlay" />
        <div className="page-hero-mesh" aria-hidden="true" />
        <div className="page-hero-inner">
          <div className="page-hero-content">
            <AnimateOnScroll animation="fade-up">
              <span className="hero-label">About IPA Advisory</span>
              <h1>Strategic Counsel.<br />Institutional Excellence.</h1>
              <p>
                Dedicated to providing strategic advisory and expert solutions globally
                through excellence, integrity, and innovation.
              </p>
              <div className="page-hero-actions">
                <button type="button" className="btn-p" onClick={() => scrollTo('foundation')}>
                  Our Heritage
                </button>
                <button type="button" className="btn-s" onClick={() => navigate('/contact')}>
                  Contact Us
                </button>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
        <div className="page-hero-dots">
          {heroImages.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`page-hero-dot ${index === currentImageIndex ? 'active' : ''}`}
              onClick={() => setCurrentImageIndex(index)}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      <TrustBar />
      <SectionDivider variant="gold" />

      <section className="page-section" id="foundation">
        <span className="page-section-watermark">01</span>
        <div className="page-section-container">
          <AnimateOnScroll animation="fade-up">
            <div className="page-section-header">
              <span className="sec-eyebrow">Our Foundation</span>
              <h2>Mission, Vision & <span className="gradient-text">Values</span></h2>
              <p>The principles that guide every engagement and define our commitment to institutional excellence.</p>
            </div>
          </AnimateOnScroll>
          <div className="foundation-grid-premium">
            {FOUNDATION.map((item, idx) => (
              <AnimateOnScroll key={item.title} animation="fade-up" delay={idx * 100}>
                <div className="premium-card">
                  <div className="premium-card-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      <section className="page-section page-section--alt">
        <span className="page-section-watermark">02</span>
        <div className="page-section-container">
          <AnimateOnScroll animation="fade-up">
            <div className="page-section-header">
              <span className="sec-eyebrow">What We Stand For</span>
              <h2>Our Core <span className="gradient-text">Values</span></h2>
            </div>
          </AnimateOnScroll>
          <div className="page-quote-block">
            <AnimateOnScroll animation="fade-up" delay={100}>
              <blockquote>
                &ldquo;We measure success not by reports delivered, but by institutional outcomes achieved.&rdquo;
              </blockquote>
            </AnimateOnScroll>
          </div>
          <div className="values-list-premium">
            {VALUES.map((item, idx) => (
              <AnimateOnScroll key={item.title} animation="fade-up" delay={150 + idx * 70}>
                <div className="value-row-premium">
                  <div className="value-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="cyan" />

      <section className="page-section">
        <span className="page-section-watermark">03</span>
        <div className="page-section-container">
          <AnimateOnScroll animation="fade-up">
            <div className="page-section-header">
              <span className="sec-eyebrow">Client Segments</span>
              <h2>Who We <span className="gradient-text">Serve</span></h2>
              <p>
                We partner with a diverse range of clients across high-impact sectors,
                providing tailored strategic solutions to meet complex challenges.
              </p>
            </div>
          </AnimateOnScroll>
          <div className="serve-grid-premium">
            {CLIENTS.map((client, idx) => (
              <AnimateOnScroll key={client.num} animation="scale-in" delay={idx * 80}>
                <div className="serve-card-premium">
                  <div className="serve-card-header-premium">
                    <div className="serve-card-icon-premium">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                      </svg>
                    </div>
                    <span className="serve-card-number-premium">{client.num}</span>
                  </div>
                  <h3>{client.title}</h3>
                  <p>{client.text}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="gold" />
      <Team navigate={navigate} />
      <Footer navigate={navigate} />
    </div>
  )
}

export default AboutPage
