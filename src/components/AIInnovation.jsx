import { useEffect, useRef, useState } from 'react'
import Icons from './Icons'
import { aiCapabilities } from '../data/aiCapabilities'

function AIInnovation() {  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.15, rootMargin: '-50px 0px' }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const IconComponent = ({ name }) => {
    const Icon = Icons[name]
    return Icon ? <Icon /> : null
  }

  return (
    <section className="ai-innovation" id="ai-innovation" ref={sectionRef}>
      <div className="ai-innovation-bg" aria-hidden="true">
        <div className="ai-network-grid"></div>
        <div className="ai-network-lines"></div>
      </div>
      <div className="ai-innovation-container">
        <div className="ai-innovation-header">
          <div
            className={`sec-eyebrow section-animate ${isVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '0s' }}
          >
            Innovation
          </div>
          <h2
            className={`section-animate ${isVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '0.1s' }}
          >
            AI-Powered <span className="gradient-text">Financial Transformation</span>
          </h2>
        </div>
        <div className="ai-capabilities-grid">
          {aiCapabilities.map((item, idx) => (
            <div
              key={item.title}
              className={`ai-capability-card section-animate ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${0.2 + idx * 0.07}s` }}
            >
              <div className="ai-capability-icon">
                <IconComponent name={item.icon} />
              </div>
              <h4>{item.title}</h4>
              <div className="ai-capability-glow" aria-hidden="true"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AIInnovation
