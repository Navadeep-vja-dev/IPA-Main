import Icons from './Icons'
import { whyData } from '../data/why'
import AnimateOnScroll from './AnimateOnScroll'

function Why() {
  const IconComponent = ({ name }) => {
    const Icon = Icons[name]
    return Icon ? <Icon /> : null
  }

  return (
    <section className="why-section" id="why">
      <div className="why-container">
        <div className="why-header">
          <AnimateOnScroll animation="fade-up">
            <div className="sec-eyebrow">Why Choose Us</div>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fade-up" delay={100}>
            <h2>
              Trusted Partner for <span className="gradient-text">High-Stakes Mandates</span>
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fade-up" delay={200}>
            <p className="why-subtitle">
              IPA Advisory is built on discretion, expertise, and institutional insight
            </p>
          </AnimateOnScroll>
        </div>

        <div className="why-cards-grid">
          {whyData.map((item, idx) => (
            <AnimateOnScroll key={item.title} animation="fade-up" delay={300 + idx * 80}>
              <div className="why-feature-card">
                <div className="why-card-top">
                  <div className="why-card-icon">
                    <IconComponent name={item.icon} />
                  </div>
                  <span className="why-card-number">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
                <div className="why-card-line"></div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Why
