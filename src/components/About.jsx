import { Shield, Bolt, Chart, Globe } from './Icons'
import AnimateOnScroll from './AnimateOnScroll'

const VALUES = [
  { icon: Shield, label: 'Integrity & Discretion' },
  { icon: Bolt, label: 'Excellence in Execution' },
  { icon: Chart, label: 'Institutional Impact' },
  { icon: Globe, label: 'Global Perspective' },
]

function About() {
  return (
    <section className="about about-premium" id="about">
      <div className="section-number" aria-hidden="true">01</div>
      <div className="about-grid about-grid-premium">
        <div className="about-content">
          <AnimateOnScroll animation="fade-up">
            <div className="sec-eyebrow">About Us</div>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fade-up" delay={100}>
            <h3>
              Where Strategy Meets
              <br />
              <span className="gradient-text">Trusted Counsel</span>
            </h3>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fade-up" delay={200}>
            <p className="about-lead">
              IPA Advisory LLC exists to support decision-makers navigating
              complexity, transformation, and growth. Our firm provides strategic
              insight, confidential counsel, and structured advisory solutions
              across government, corporate, financial, and private mandates.
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fade-up" delay={280}>
            <p>
              We operate at the intersection of policy, strategy, governance,
              finance, and institutional development—serving clients in the UAE
              and internationally.
            </p>
          </AnimateOnScroll>

          <div className="about-quote-block">
            <AnimateOnScroll animation="fade-up" delay={340}>
              <blockquote>
                &ldquo;Principal-led engagement with the discretion and rigor demanded by the world&apos;s most consequential mandates.&rdquo;
              </blockquote>
            </AnimateOnScroll>
          </div>

          <div className="values values-premium">
            {VALUES.map(({ icon: Icon, label }, idx) => (
              <AnimateOnScroll key={label} animation="fade-up" delay={400 + idx * 80}>
                <div className="value value-premium">
                  <div className="value-icon">
                    <Icon />
                  </div>
                  <span>{label}</span>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>

        <AnimateOnScroll animation="scale-in" delay={200} className="about-visual-wrap">
          <div className="about-visual about-visual-premium">
            <div className="about-img about-img-premium">
              <img
                src="/optimized/about-ipa-corrected.svg"
                alt="IPA Advisory"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="about-floating-card">
              <span className="about-floating-value">10</span>
              <span className="about-floating-label">Advisory Disciplines</span>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}

export default About
