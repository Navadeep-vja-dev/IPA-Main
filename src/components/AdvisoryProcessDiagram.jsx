import { advisoryProcessSteps } from '../data/navServices'
import AnimateOnScroll from './AnimateOnScroll'

function AdvisoryProcessDiagram() {
  return (
    <div className="infographic-section">
      <AnimateOnScroll animation="fade-up">
        <div className="process-diagram" role="list" aria-label="Advisory process">
          {advisoryProcessSteps.map((item) => (
            <div className="process-step" key={item.step} role="listitem">
              <div className="process-step-icon">{item.step}</div>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </AnimateOnScroll>
    </div>
  )
}

export default AdvisoryProcessDiagram
