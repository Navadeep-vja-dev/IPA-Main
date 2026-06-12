import AnimateOnScroll from './AnimateOnScroll'

function CTA({ navigate }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="cta-section cta-section-premium">
      <AnimateOnScroll animation="scale-in">
        <div className="cta-box cta-box-premium">
          <div className="cta-box-accent" aria-hidden="true"></div>
          <div className="cta-content">
            <span className="sec-eyebrow">Start the Conversation</span>
            <h2>Engage With <span className="gradient-text">IPA Advisory</span></h2>
            <p>Whether advising governments, boards, corporates, or private principals, we provide clarity, structure, and strategic direction.</p>
            <div className="cta-actions">
              <a href="#contact" className="btn-p" onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>
                Connect With Our Team
              </a>
              <a
                href="/services"
                className="btn-s"
                onClick={(e) => {
                  e.preventDefault()
                  if (navigate) navigate('/services')
                }}
              >
                View All Services
              </a>
            </div>
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  )
}

export default CTA
