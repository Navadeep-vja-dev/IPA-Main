import { impactMetrics } from '../data/impactMetrics'
import AnimateOnScroll from './AnimateOnScroll'

function TrustBar() {
  return (
    <section className="trust-bar" aria-label="Firm credentials">
      <div className="trust-bar-inner">
        {impactMetrics.map((metric, idx) => (
          <AnimateOnScroll key={metric.label} animation="fade-up" delay={idx * 80}>
            <div className="trust-bar-item">
              <span className="trust-bar-value">
                {metric.value}{metric.suffix}
              </span>
              <span className="trust-bar-label">{metric.label}</span>
            </div>
          </AnimateOnScroll>
        ))}
        <AnimateOnScroll animation="fade-up" delay={320}>
          <div className="trust-bar-item trust-bar-item--highlight">
            <span className="trust-bar-value">Dubai</span>
            <span className="trust-bar-label">Global Headquarters</span>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}

export default TrustBar
