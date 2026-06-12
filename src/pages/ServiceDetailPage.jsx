import {
  Navigation,
  Footer,
  TrustBar,
  SectionDivider,
  AnimateOnScroll,
} from '../components'

function AreaIcon({ type }) {
  const props = {
    width: 28,
    height: 28,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }

  if (type === 'strategy') {
    return (
      <svg {...props}>
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    )
  }
  if (type === 'account_balance') {
    return (
      <svg {...props}>
        <line x1="3" y1="22" x2="21" y2="22" />
        <line x1="6" y1="18" x2="6" y2="11" />
        <line x1="10" y1="18" x2="10" y2="11" />
        <line x1="14" y1="18" x2="14" y2="11" />
        <line x1="18" y1="18" x2="18" y2="11" />
        <polygon points="12 2 20 7 4 7" />
      </svg>
    )
  }
  if (type === 'handshake') {
    return (
      <svg {...props}>
        <path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z" />
      </svg>
    )
  }
  if (type === 'groups') {
    return (
      <svg {...props}>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  }
  return null
}

function ServiceDetailPage({ service, navigate }) {
  if (!service) {
    return (
      <div className="page-shell service-detail-page-premium">
        <Navigation navigate={navigate} />
        <div className="page-section">
          <div className="page-section-container" style={{ textAlign: 'center' }}>
            <h1 style={{ color: 'var(--text-heading)', marginBottom: '1.5rem' }}>Service Not Found</h1>
            <button type="button" className="btn-p" onClick={() => navigate('/services')}>
              View All Services
            </button>
          </div>
        </div>
        <Footer navigate={navigate} />
      </div>
    )
  }

  return (
    <div className="page-shell service-detail-page-premium">
      <div className="glow glow-1"></div>
      <div className="glow glow-2"></div>
      <Navigation navigate={navigate} />

      <section className="page-hero-premium page-hero-premium--image service-detail-hero-premium">
        <div
          className="page-hero-bg"
          style={{ backgroundImage: `url(${service.heroImage})` }}
        />
        <div className="page-hero-overlay" />
        <div className="page-hero-mesh" aria-hidden="true" />
        <div className="page-hero-inner">
          <div className="page-hero-content">
            <AnimateOnScroll animation="fade-up">
              <span className="hero-label">Service Detail</span>
              <h1>{service.title}</h1>
              <p>{service.subtitle}</p>
              <div className="page-hero-actions">
                <button type="button" className="btn-p" onClick={() => navigate('/contact')}>
                  Request Consultation
                </button>
                <button type="button" className="btn-s" onClick={() => navigate('/services')}>
                  All Services
                </button>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <TrustBar />
      <SectionDivider variant="gold" />

      <section className="page-section">
        <span className="page-section-watermark">01</span>
        <div className="page-section-container">
          <AnimateOnScroll animation="fade-up">
            <div className="page-section-header">
              <span className="sec-eyebrow">Service Introduction</span>
              <h2>Overview</h2>
            </div>
          </AnimateOnScroll>
          <div className="overview-content-premium">
            {service.overview.map((paragraph, index) => (
              <AnimateOnScroll key={index} animation="fade-up" delay={100 + index * 80}>
                <p>{paragraph}</p>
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
              <span className="sec-eyebrow">Key Areas of Support</span>
              <h2>Our Capabilities</h2>
            </div>
          </AnimateOnScroll>
          <div className="areas-grid-premium">
            {service.areas.map((area, index) => (
              <AnimateOnScroll key={area.title} animation="fade-up" delay={80 + index * 70}>
                <div className="area-card-premium">
                  <div className="area-card-header-premium">
                    <div className="area-icon-premium">
                      <AreaIcon type={area.icon} />
                    </div>
                    <span className="area-number-premium">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h3>{area.title}</h3>
                  <ul className="area-points-premium">
                    {area.points.map((point) => (
                      <li key={point.title}>
                        <svg className="point-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                        <div>
                          <h4>{point.title}</h4>
                          <p>{point.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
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
          <div className="split-content-premium">
            <AnimateOnScroll animation="fade-right">
              <div className="split-image-premium">
                <img src={service.whyImage} alt="IPA Advisory" loading="lazy" decoding="async" />
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll animation="fade-left" delay={100}>
              <div className="split-text-block">
                <span className="sec-eyebrow">Our Differentiators</span>
                <h2>Why Choose IPA Advisory</h2>
                <p>{service.whyIntro}</p>
                <ul className="why-points-premium">
                  {service.differentiators.map((diff) => (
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

      <SectionDivider variant="gold" />

      <section className="page-cta-band">
        <div className="page-section-container">
          <AnimateOnScroll animation="fade-up">
            <div className="cta-box-premium">
              <div className="cta-box-accent" aria-hidden="true" />
              <span className="sec-eyebrow">Start the Conversation</span>
              <h2>Engage IPA Advisory</h2>
              <p>
                Ready to elevate your strategic outlook? Contact our senior partners directly to discuss
                how our advisory services can align with your objectives.
              </p>
              <div className="cta-cards-premium">
                <div className="cta-card-premium">
                  <span className="cta-card-label">General Inquiries</span>
                  <a href="mailto:info@ipaadvisory.ae">info@ipaadvisory.ae</a>
                  <a href="tel:+971543933559">+971 54 393 3559</a>
                </div>
                <div className="cta-card-premium">
                  <span className="cta-card-label">Confidential Consultation</span>
                  <a href="mailto:info@ipaadvisory.ae">info@ipaadvisory.ae</a>
                  <span>Direct Line Available on Request</span>
                </div>
              </div>
              <button type="button" className="btn-p" onClick={() => navigate('/contact')}>
                Schedule a Consultation
              </button>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <Footer navigate={navigate} />
    </div>
  )
}

export default ServiceDetailPage
