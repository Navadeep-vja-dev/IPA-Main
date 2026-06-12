import { useEffect, useRef, useState } from 'react'
import { impactMetrics } from '../data/impactMetrics'

function useCountUp(target, active, duration = 2000) {
  const [count, setCount] = useState(0)
  const reducedMotion = typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (!active) return
    if (reducedMotion) {
      setCount(target)
      return
    }
    let start = 0
    const step = Math.max(1, Math.ceil(target / (duration / 16)))
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(start)
      }
    }, 16)
    return () => clearInterval(timer)
  }, [target, active, duration, reducedMotion])

  return count
}

function ImpactRing({ value, max, active }) {
  const radius = 34
  const circumference = 2 * Math.PI * radius
  const progress = Math.min(value / max, 1)
  const offset = circumference * (1 - progress)

  return (
    <svg className="impact-ring-svg" width="80" height="80" viewBox="0 0 80 80" aria-hidden="true">
      <circle className="impact-ring-bg" cx="40" cy="40" r={radius} />
      <circle
        className="impact-ring-fill"
        cx="40"
        cy="40"
        r={radius}
        strokeDasharray={circumference}
        strokeDashoffset={active ? offset : circumference}
      />
    </svg>
  )
}

function MetricCard({ metric, active, delay, ringMax }) {
  const count = useCountUp(metric.value, active)

  return (
    <div
      className={`impact-card section-animate ${active ? 'visible' : ''}`}
      style={{ transitionDelay: delay }}
    >
      <div className="impact-ring-wrap">
        <ImpactRing value={metric.value} max={ringMax} active={active} />
        <span className="impact-ring-value">
          {count}{metric.suffix}
        </span>
      </div>
      <span className="impact-label">{metric.label}</span>
    </div>
  )
}

function Impact() {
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
      { threshold: 0.25, rootMargin: '-40px 0px' }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const ringMaxes = [20, 500, 10, 4]

  return (
    <section className="impact-section" id="impact" ref={sectionRef}>
      <div className="impact-container">
        <div className="sec-header" style={{ marginBottom: '2.5rem' }}>
          <div className={`sec-eyebrow section-animate ${isVisible ? 'visible' : ''}`}>Our Impact</div>
          <h2 className={`section-animate ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
            Measurable <span className="gradient-text">Excellence</span>
          </h2>
        </div>
        <div className="impact-grid">
          {impactMetrics.map((metric, idx) => (
            <MetricCard
              key={metric.label}
              metric={metric}
              active={isVisible}
              delay={`${0.1 + idx * 0.08}s`}
              ringMax={ringMaxes[idx] ?? 100}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Impact
