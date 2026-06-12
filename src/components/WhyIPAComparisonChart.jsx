import { whyData } from '../data/why'
import Icons from './Icons'
import AnimateOnScroll from './AnimateOnScroll'

function WhyIPAComparisonChart() {
  const IconComponent = ({ name }) => {
    const Icon = Icons[name]
    return Icon ? <Icon /> : null
  }

  return (
    <div className="why-comparison-grid" role="list" aria-label="Why IPA differentiators">
      {whyData.map((item, idx) => (
        <AnimateOnScroll key={item.title} animation="scale-in" delay={idx * 80} className="why-comparison-cell">
          <div className="why-comparison-item" role="listitem">
            <div className="why-comparison-icon">
              <IconComponent name={item.icon} />
            </div>
            <h4>{item.title}</h4>
            <p>{item.desc}</p>
          </div>
        </AnimateOnScroll>
      ))}
    </div>
  )
}

export default WhyIPAComparisonChart
