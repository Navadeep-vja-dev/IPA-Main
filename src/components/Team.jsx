import { User } from './Icons'
import { teamData } from '../data/team'
import AnimateOnScroll from './AnimateOnScroll'

function Team({ navigate }) {
  return (
    <section className="team" id="team">
      <div className="sec-header">
        <AnimateOnScroll animation="fade-up">
          <div className="sec-eyebrow">Leadership</div>
        </AnimateOnScroll>
        <AnimateOnScroll animation="fade-up" delay={100}>
          <h2>
            Key <span className="gradient-text">Persons</span>
          </h2>
        </AnimateOnScroll>
        <AnimateOnScroll animation="fade-up" delay={200}>
          <p>
            Senior advisors with decades of experience across government, finance, and strategic advisory
          </p>
        </AnimateOnScroll>
      </div>
      <div className="team-grid">
        {teamData.map((member, idx) => (
          <AnimateOnScroll key={member.slug ?? idx} animation="fade-up" delay={300 + idx * 100}>
            <div className="team-card team-card-executive">
              <div className="team-avatar">
                {member.image ? <img src={member.image} alt={member.name} loading="lazy" decoding="async" /> : <User />}
              </div>
              <h4>{member.name}</h4>
              <div className="team-role">{member.role}</div>
              <p>{member.desc}</p>
              {member.slug && (
                <button className="btn-s" onClick={() => navigate && navigate(`/leader/${member.slug}`)}>
                  View Profile
                </button>
              )}
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </section>
  )
}

export default Team
