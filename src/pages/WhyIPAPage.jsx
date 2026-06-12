import { Navigation, Footer, WhyIPAComparisonChart } from '../components'

const services = [
  {
    id: 1,
    title: 'Strategic, Board-Level & Government Advisory',
    description: 'Trusted counsel for governments, institutions & leaders navigating complex strategic challenges.',
    image: '/why-ipa/pillar-strategic.jpg',
    slug: 'strategic-advisory'
  },
  {
    id: 2,
    title: 'Management Consulting & Business Advisory',
    description: 'Business transformation, performance improvement & sustainable growth strategies.',
    image: '/why-ipa/pillar-government.jpg',
    slug: 'management-consulting'
  },
  {
    id: 3,
    title: 'Financial Advisory & Corporate Finance',
    description: 'Strategic financial insight for value creation, capital structure & growth.',
    image: '/why-ipa/pillar-financial.jpg',
    slug: 'financial-advisory'
  },
  {
    id: 4,
    title: 'Family Office, UHNW & Private Advisory',
    description: 'Legacy planning, succession & private institutional structures for principals.',
    image: '/why-ipa/service-4-family.jpg',
    slug: 'family-office'
  },
  {
    id: 5,
    title: 'Corporate Governance, Ethics & Compliance',
    description: 'Governance frameworks, integrity systems and institutional accountability.',
    image: '/why-ipa/pillar-government.jpg',
    slug: 'governance-compliance'
  },
  {
    id: 6,
    title: 'Investment, Economic & Development Advisory',
    description: 'Strategic investment, sector growth & national development priorities.',
    image: '/why-ipa/pillar-infrastructure.jpg',
    slug: 'investment-development'
  },
  {
    id: 7,
    title: 'Technology, Digital & Innovation Advisory',
    description: 'Digital transformation, AI strategy & future-ready institutions.',
    image: '/why-ipa/pillar-tech.jpg',
    slug: 'tech-innovation'
  },
  {
    id: 8,
    title: 'Crisis, Reputation & Special Situations',
    description: 'High-stakes, sensitive and time-critical mandates requiring discretion.',
    image: '/why-ipa/pillar-risk.jpg',
    slug: 'crisis-advisory'
  },
  {
    id: 9,
    title: 'International & Cross-Border Advisory',
    description: 'Global expansion, foreign investment & international partnerships.',
    image: '/why-ipa/pillar-crossborder.jpg',
    slug: 'cross-border'
  },
  {
    id: 10,
    title: 'Research, Thought Leadership & Knowledge',
    description: 'Insight-driven research supporting strategy, policy & decision-making.',
    image: '/why-ipa/pillar-impact.jpg',
    slug: 'research-advisory'
  }
]

const differentiators = [
  {
    title: 'Principal-Led Engagement',
    description: 'Senior partners directly oversee and execute all mandates, ensuring top-tier attention and accountability.'
  },
  {
    title: 'Institutional Expertise',
    description: 'Deep experience working within complex government, sovereign, and corporate frameworks.'
  },
  {
    title: 'Confidentiality & Discretion',
    description: 'We uphold the highest standards of privacy for sensitive sovereign and corporate matters.'
  },
  {
    title: 'Strategic Impact',
    description: 'Focus on delivering measurable, long-term value rather than just theoretical advice.'
  },
  {
    title: 'Global & Regional Depth',
    description: 'Bridging international best practices with profound local and regional nuance.'
  }
]

function WhyIPAPage({ navigate }) {
  return (
    <div className="why-ipa-page">
      <Navigation navigate={navigate} />

      {/* Hero Section */}
      <section className="why-ipa-hero">
        <div className="why-ipa-hero-content">
          <span className="hero-label">Why IPA Advisory</span>
          <h1>Strategic Counsel for Institutions & Leaders</h1>
          <p>
            IPA Advisory provides trusted, principal-led advisory services to governments,
            sovereign entities, corporates, and ultra-high-net-worth principals across
            strategic, financial, and institutional mandates.
          </p>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="why-ipa-approach">
        <div className="why-ipa-container">
          <div className="approach-grid">
            <div className="approach-image">
              <img
                src="/optimized/why-ipa.webp"
                alt="IPA Advisory Approach"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="approach-content">
              <span className="section-label">Our Approach</span>
              <h2>Why Choose IPA Advisory</h2>
              <p className="approach-intro">
                Our firm operates at the intersection of private wealth and public policy.
                We bring a bespoke lens to every engagement, ensuring discretion and impact.
              </p>
              <ul className="why-points">
                {differentiators.map((diff, index) => (
                  <li key={index}>
                    <svg className="check-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    <div>
                      <h4>{diff.title}</h4>
                      <p>{diff.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section
      <section className="why-ipa-services">
        <div className="why-ipa-container">
          <div className="services-header">
            <span className="section-label">Our Advisory Services</span>
            <h2>10 Specialized Disciplines</h2>
            <p>Comprehensive advisory across strategic, financial, and institutional mandates.</p>
          </div>
          <div className="pillars-grid">
            {services.map((service) => (
              <div className="pillar-card" key={service.id}>
                <div className="pillar-image">
                  <img src={service.image} alt={service.title} />
                </div>
                <div className="pillar-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <button className="pillar-btn" onClick={() => navigate(`/services/${service.slug}`)}>
                    <span>Learn More</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <section className="why-ipa-differentiators">
        <div className="why-ipa-container">
          <div className="services-header">
            <span className="section-label">Differentiators</span>
            <h2>What Sets <span className="gradient-text">IPA Apart</span></h2>
            <p>Principal-led advisory built on institutional trust and strategic impact.</p>
          </div>
          <WhyIPAComparisonChart />
        </div>
      </section>

      {/* CTA Section */}
      <section className="why-ipa-cta">
        <div className="why-ipa-container">
          <span className="section-label">Start the Conversation</span>
          <h3>Engage IPA Advisory</h3>
          <p>
            Ready to elevate your strategic outlook? Contact our senior partners directly
            to discuss how our advisory services can align with your objectives.
          </p>
          <div className="why-ipa-cta-buttons">
            <button className="btn-p" onClick={() => navigate('/contact')}>
              Request Consultation
            </button>
            <button className="btn-s" onClick={() => navigate('/services')}>
              View All Services
            </button>
          </div>
        </div>
      </section>

      <Footer navigate={navigate} />
    </div>
  )
}

export default WhyIPAPage
