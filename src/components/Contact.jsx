import { useState, useEffect, useRef } from 'react'
import { Location, Mail, Phone } from './Icons'

function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    orgType: '',
    message: ''
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.2, rootMargin: '-50px 0px' }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for your inquiry. We will be in touch shortly.')
  }

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      <div className="contact-grid">
        <div className="contact-info">
          <div
            className={`sec-eyebrow section-animate ${isVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '0s' }}
          >
            Contact
          </div>
          <h3
            className={`section-animate ${isVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '0.1s' }}
          >
            Request a Confidential <span className="gradient-text">Consultation</span>
          </h3>
          <p
            className={`section-animate ${isVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '0.2s' }}
          >
            IPA Advisory welcomes inquiries from governments, institutions, corporates, and private principals seeking strategic counsel.
          </p>
          <div className="contact-details">
            <div
              className={`contact-item section-animate ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: '0.3s' }}
            >
              <div className="contact-icon"><Location /></div>
              <div className="contact-text">
                <strong>Address</strong>
                <span>P.O. Box 89498, Burj Al Salam 3404, Sheikh Zayed Road, Trade Centre First, Dubai, UAE</span>
              </div>
            </div>
            <div
              className={`contact-item section-animate ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: '0.4s' }}
            >
              <div className="contact-icon"><Mail /></div>
              <div className="contact-text">
                <strong>Email</strong>
                <a href="mailto:info@ipaadvisory.ae">info@ipaadvisory.ae</a>
              </div>
            </div>
            <div
              className={`contact-item section-animate ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: '0.5s' }}
            >
              <div className="contact-icon"><Phone /></div>
              <div className="contact-text">
                <strong>Office Number</strong>
                <a href="tel:+971543933559">+971 543933559</a>
              </div>
            </div>
          </div>
        </div>
        <div
          className={`contact-form section-animate-scale ${isVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '0.2s' }}
        >
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input
                  type="text"
                  placeholder="Your first name"
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input
                  type="text"
                  placeholder="Your last name"
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  placeholder="+971 XXX XXX XXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Organization Type</label>
              <select
                required
                value={formData.orgType}
                onChange={(e) => setFormData({ ...formData, orgType: e.target.value })}
              >
                <option value="">Select type</option>
                <option value="gov">Government / Public Institution</option>
                <option value="sov">Sovereign-Linked Entity</option>
                <option value="corp">Corporate / Partnership</option>
                <option value="fam">Family Office / UHNW</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea
                placeholder="Tell us about your advisory needs..."
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              ></textarea>
            </div>
            <button type="submit" className="form-submit">Submit Inquiry</button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
