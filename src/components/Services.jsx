import { useState, useEffect, useRef } from 'react'
import Icons from './Icons'
import { servicesData } from '../data/services'
import AnimateOnScroll from './AnimateOnScroll'

function Services() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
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

  useEffect(() => {
    if (!isVisible) return

    const interval = setInterval(() => {
      setIsAnimating(true)
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % servicesData.length)
        setIsAnimating(false)
      }, 300)
    }, 6000)

    return () => clearInterval(interval)
  }, [isVisible])

  const IconComponent = ({ name }) => {
    const Icon = Icons[name]
    return Icon ? <Icon /> : null
  }

  const activeService = servicesData[activeIndex]

  return (
    <section className="services" id="services" ref={sectionRef}>
      <div className="sec-header">
        <AnimateOnScroll animation="fade-up" delay={0}>
          <div className="sec-eyebrow">Our Services</div>
        </AnimateOnScroll>
        <AnimateOnScroll animation="fade-up" delay={100}>
          <h2>
            Comprehensive <span className="gradient-text">Advisory Solutions</span>
          </h2>
        </AnimateOnScroll>
        <AnimateOnScroll animation="fade-up" delay={200}>
          <p>
            Tailored strategic counsel across government, corporate, financial, and private mandates
          </p>
        </AnimateOnScroll>
      </div>
      <AnimateOnScroll animation="fade-up" delay={300}>
        <div className={`srv-cockpit ${isVisible ? 'visible' : ''}`}>
          <div className="srv-progress">
            {servicesData.map((_, idx) => (
              <div
                key={idx}
                className={`srv-progress-dot ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => {
                  setIsAnimating(true)
                  setTimeout(() => {
                    setActiveIndex(idx)
                    setIsAnimating(false)
                  }, 300)
                }}
              />
            ))}
          </div>

          <div className={`srv-content-slider ${isAnimating ? 'animating' : ''}`}>
            <div className="srv-detail">
              <div className="srv-info">
                <span className="srv-counter">{String(activeIndex + 1).padStart(2, '0')} / {String(servicesData.length).padStart(2, '0')}</span>
                <h3>{activeService.title}<span className="gradient-text">{activeService.titleHighlight}</span></h3>
                <p>{activeService.desc}</p>
                <div className="features">
                  {activeService.features.map((feat, idx) => (
                    <div className="feature" key={idx}>
                      <div className="feat-icon"><IconComponent name={feat.icon} /></div>
                      <div>
                        <h4>{feat.title}</h4>
                        <p>{feat.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="srv-visual">
                <img
                  src={activeService.image}
                  alt={activeService.tab}
                  className="srv-image"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  )
}

export default Services
