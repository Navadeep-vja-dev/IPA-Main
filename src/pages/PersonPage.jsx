import Navigation from '../components/Navigation'
import Footer from '../components/Footer'
import { Mail, Location as LocationIcon, Sparkle, Check, Phone } from '../components/Icons'
import { teamData } from '../data/team'

function PersonPage({ person, navigate }) {
  const related = teamData.filter((m) => m.slug !== person.slug).slice(0, 3)

  const goHome = () => navigate ? navigate('/') : (window.location.href = '/')

  return (
    <div className="person-shell">
      <Navigation navigate={navigate} />
      <div className="person-wrap">
        <div className="person-hero-card">
          <div className="person-photo">
            <img src={person.image} alt={person.name} decoding="async" />
            <div className="chip-years">
              <span>{person.years}+</span>
              <small>Years Experience</small>
            </div>
          </div>
          <div className="person-head">
            <div className="crumbs">
              <button onClick={goHome}>Leadership</button>
              <span>›</span>
              <span>{person.role}</span>
            </div>
            <h1>{person.name}</h1>
            <p className="subtitle">{person.role}</p>
            {person.quote && (
              <blockquote>
                <span className="quote-icon">“</span>
                <p>{person.quote}</p>
              </blockquote>
            )}
            <div className="person-actions">
              <button className="btn-p" onClick={() => navigate && navigate('/#contact')}>Contact Expert</button>
              <button className="btn-s" onClick={goHome}>Back to Leadership</button>
            </div>
          </div>
        </div>

        <div className="person-main">
          <div className="person-left">
            <section className="card-section">
              <h3>Professional Background</h3>
              {person.background.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>

            <section className="card-section">
              <h3>Areas of Expertise</h3>
              <div className="expertise-grid">
                {person.expertise.map((item) => (
                  <div className="pill-card" key={item.title}>
                    <div className="pill-icon"><Sparkle /></div>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="card-section">
              <h3>Key Achievements</h3>
              <ul className="tick-list">
                {person.achievements.map((a) => (
                  <li key={a}><Check /> {a}</li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="person-aside">
            <div className="info-card">
              <h4>Contact Information</h4>
              <div className="info-row"><Mail /> {person.contact.email}</div>
              <div className="info-row"><LocationIcon /> {person.contact.location}</div>
              {person.contact.phone && <div className="info-row"><Phone /> {person.contact.phone}</div>}
            </div>
            <div className="info-card">
              <h4>Industry Focus</h4>
              <div className="tag-cloud">
                {person.industry.map((t) => (
                  <span key={t} className="tag chip">{t}</span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <section className="related">
          <div className="related-head">
            <h3>Related Experts</h3>
            <button className="link-btn" onClick={goHome}>View all Leadership →</button>
          </div>
          <div className="related-grid">
            {related.map((m) => (
              <div className="related-card" key={m.slug}>
                <img src={m.image} alt={m.name} loading="lazy" decoding="async" />
                <h4>{m.name}</h4>
                <p>{m.role}</p>
                <button className="btn-s" onClick={() => navigate && navigate(`/leader/${m.slug}`)}>
                  View Profile
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
      <Footer navigate={navigate} />
    </div>
  )
}

export default PersonPage
