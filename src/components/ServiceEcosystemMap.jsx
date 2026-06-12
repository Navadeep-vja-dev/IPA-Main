import { serviceMenuGroups } from '../data/navServices'
import AnimateOnScroll from './AnimateOnScroll'

function ServiceEcosystemMap() {
  const [strategic, specialized] = serviceMenuGroups

  return (
    <div className="infographic-section">
      <AnimateOnScroll animation="fade-up">
        <div className="service-ecosystem" aria-label="Service ecosystem">
          <div className="ecosystem-cluster">
            <h3>{strategic.heading}</h3>
            <div className="ecosystem-items">
              {strategic.items.map((item) => (
                <div className="ecosystem-item" key={item.slug}>
                  {item.label}
                </div>
              ))}
            </div>
          </div>
          <div className="ecosystem-hub">
            <div className="ecosystem-hub-circle">IPA</div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-caption)' }}>
              Integrated advisory ecosystem
            </p>
          </div>
          <div className="ecosystem-cluster">
            <h3>{specialized.heading}</h3>
            <div className="ecosystem-items">
              {specialized.items.map((item) => (
                <div className="ecosystem-item" key={item.slug}>
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimateOnScroll>
    </div>
  )
}

export default ServiceEcosystemMap
