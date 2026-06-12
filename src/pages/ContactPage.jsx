import { useState } from 'react'
import { Navigation, Footer, OfficeMap } from '../components'

function ContactPage({ navigate }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    inquiry: 'Sovereign Risk Advisory',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
  }

  return (
    <div className="contact-page">
      <Navigation navigate={navigate} />

      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-container">
          <div className="contact-hero-bg"></div>
          <div className="contact-hero-overlay"></div>
          <div className="contact-hero-content">
            <h1>Strategic Counsel for Global Challenges</h1>
            <p>
              High-stakes inquiries and confidential consultations for sovereign wealth funds
              and global enterprises.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Layout */}
      <section className="contact-layout">
        <div className="contact-container">
          {/* Left: Contact Form */}
          <div className="contact-form-card">
            <h2>Confidential Inquiry</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <label className="form-field">
                  <span className="form-label">First Name</span>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                </label>
                <label className="form-field">
                  <span className="form-label">Last Name</span>
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                </label>
              </div>
              <label className="form-field">
                <span className="form-label">Professional Email</span>
                <input
                  type="email"
                  name="email"
                  placeholder="corporate@organization.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </label>
              <label className="form-field">
                <span className="form-label">Nature of Inquiry</span>
                <select name="inquiry" value={formData.inquiry} onChange={handleChange}>
                  <option>Sovereign Risk Advisory</option>
                  <option>Institutional Investment</option>
                  <option>Strategic Consulting</option>
                  <option>Other Confidential Matter</option>
                </select>
              </label>
              <label className="form-field">
                <span className="form-label">Message</span>
                <textarea
                  name="message"
                  placeholder="Briefly describe your requirements..."
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                />
              </label>
              <button type="submit" className="btn-p contact-submit">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
                Submit Secure Inquiry
              </button>
            </form>
          </div>

          {/* Right: Office Info & Map */}
          <div className="contact-info-side">
            {/* Direct Contact */}
            <div className="direct-contact-card">
              <h3>Direct Contact</h3>
              <div className="contact-items">
                <div className="contact-item">
                  <div className="contact-item-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </div>
                  <div className="contact-item-content">
                    <span className="contact-item-label">Email</span>
                    <a href="mailto:info@ipaadvisory.ae" className="contact-item-value">info@ipaadvisory.ae</a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-item-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                  </div>
                  <div className="contact-item-content">
                    <span className="contact-item-label">Office Number</span>
                    <a href="tel:+971543933559" className="contact-item-value">+971 543933559</a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-item-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                  </div>
                  <div className="contact-item-content">
                    <span className="contact-item-label">Address</span>
                    <span className="contact-item-value">P.O. Box 89498, Burj Al Salam 3404, Sheikh Zayed Road, Trade Centre First, Dubai, UAE</span>
                  </div>
                </div>
                <div className="contact-item no-border">
                  <div className="contact-item-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                  </div>
                  <div className="contact-item-content">
                    <span className="contact-item-label">Operations</span>
                    <span className="contact-item-value">Sun - Thu: 9:00 AM - 6:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            <OfficeMap />
          </div>
        </div>
      </section>

      <Footer navigate={navigate} />
    </div>
  )
}

export default ContactPage
