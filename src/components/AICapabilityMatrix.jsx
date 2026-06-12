import { aiCapabilities } from '../data/aiCapabilities'
import Icons from './Icons'
import AnimateOnScroll from './AnimateOnScroll'

function AICapabilityMatrix() {
  const IconComponent = ({ name }) => {
    const Icon = Icons[name]
    return Icon ? <Icon /> : null
  }

  return (
    <div className="infographic-section ai-matrix">
      <AnimateOnScroll animation="fade-up">
        <div className="ai-matrix" role="list" aria-label="AI capabilities matrix">
          {aiCapabilities.map((item, idx) => (
            <AnimateOnScroll key={item.title} animation="fade-up" delay={idx * 70}>
              <div className="ai-matrix-cell" role="listitem">
                <div className="ai-capability-icon" style={{ marginBottom: '0.75rem' }}>
                  <IconComponent name={item.icon} />
                </div>
                <h4>{item.title}</h4>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </AnimateOnScroll>
    </div>
  )
}

export default AICapabilityMatrix
