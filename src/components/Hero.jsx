import { useState, useEffect } from 'react'
import HeroParticles from './HeroParticles'
import AnimateOnScroll from './AnimateOnScroll'

const TRUST_BADGES = [
  'Government Advisory',
  'Corporate Strategy',
  'UHNW & Family Office',
  'Sovereign Mandates',
]

function Hero({ navigate }) {
  const [isVisible, setIsVisible] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [parallaxY, setParallaxY] = useState(0)
  const slides = ['/optimized/hero-slide-1.webp', '/optimized/hero-slide-2.webp']

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 120)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const onScroll = () => setParallaxY(Math.min(window.scrollY * 0.28, 180))
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [slides.length])

  const scrollTo = (id) => {
    if (navigate && window.location.pathname !== '/') {
      navigate(`/#${id}`)
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className={`hero hero-executive hero-cinematic hero-premium ${isVisible ? 'hero-ready' : ''}`} id="home">
      <div className="hero-executive-bg" aria-hidden="true">
        <HeroParticles />
        <div className="hero-ai-mesh"></div>
        <div className="hero-chart-lines"></div>
        <div className="hero-light-sweep"></div>
        <div className="hero-premium-gradient"></div>
      </div>

      <div className="hero-container">
        <div className="hero-content">
          <span className={`hero-label hero-animate ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
            IPA Advisory LLC
          </span>
          <h1 className={`hero-animate ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
            Strategic Counsel.
            <span className="hero-accent"> Institutional Excellence.</span>
          </h1>
          <p className={`hero-subtitle hero-animate ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.35s' }}>
            Senior-Level Strategic Advisory for Governments, Institutions,
            Corporates, and Ultra-High-Net-Worth Principals.
          </p>
          <p className={`hero-desc hero-animate ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.45s' }}>
            Empowering leaders, institutions, and nations through trusted advisory.
          </p>

          <div className={`hero-badges hero-animate ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.5s' }}>
            {TRUST_BADGES.map((badge) => (
              <span className="hero-badge" key={badge}>{badge}</span>
            ))}
          </div>

          <div className={`hero-ctas hero-animate ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.55s' }}>
            <a href="#contact" className="btn-p btn-hero-primary" onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>
              Request Consultation
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
            <a href="/services" className="btn-s" onClick={(e) => { e.preventDefault(); navigate('/services') }}>
              Explore Services
            </a>
          </div>
        </div>

        <div className="hero-visual-wrapper" style={{ transform: `translate3d(0, ${parallaxY * 0.12}px, 0)` }}>
          <div className={`hero-visual hero-visual-premium hero-animate-scale ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.3s' }}>
            <div className="hero-slider hero-slider-premium">
              {slides.map((slide, index) => (
                <div key={index} className={`hero-slide ${index === currentSlide ? 'active' : ''}`}>
                  {(index === 0 || index === currentSlide) && (
                    <img
                      src={slide}
                      alt={`Strategic Advisory ${index + 1}`}
                      className="hero-image"
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      fetchPriority={index === 0 ? 'high' : 'low'}
                    />
                  )}
                </div>
              ))}
              <div className="hero-slider-overlay" aria-hidden="true"></div>
            </div>

            <div className="hero-slider-dots hero-slider-dots-premium">
              {slides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={`hero-dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Show slide ${index + 1}`}
                />
              ))}
            </div>

            <div className={`hero-stats hero-stats-premium hero-animate ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.65s' }}>
              <div className="hero-stat">
                <span className="stat-number">15+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="hero-stat-divider" aria-hidden="true"></div>
              <div className="hero-stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Global Clients</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="hero-scroll-cue"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to about section"
      >
        <span>Discover</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>
    </section>
  )
}

export default Hero
