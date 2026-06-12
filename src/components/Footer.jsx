import Logo from "./Logo";

function Footer({ navigate }) {
  const handleNavClick = (e, path) => {
    e.preventDefault();
    if (navigate) {
      navigate(path);
    } else {
      window.location.href = path;
    }
  };

  const quickLinks = [
    { label: 'About Us', path: '/about' },
    { label: 'Our Services', path: '/services' },
    { label: 'Leadership', path: '/about' },
    { label: 'Contact', path: '/contact' },
    { label: 'Why IPA', path: '/why-ipa' },
  ];

  const services = [
    { label: 'Strategic Advisory', path: '/services/strategic-advisory' },
    { label: 'Financial Advisory', path: '/services/financial-advisory' },
    { label: 'Management Consulting', path: '/services/management-consulting' },
    { label: 'Family Office', path: '/services/family-office' },
    { label: 'Governance & Compliance', path: '/services/governance-compliance' },
  ];

  return (
    <footer className="footer-redesigned">
      <div className="footer-main">
        <div className="footer-container">
          {/* Company Info */}
          <div className="footer-company">
            <div className="footer-logo-new">
              <Logo />
            </div>
            <p className="footer-tagline">
              Senior-level strategic advisory for governments, institutions, corporates, and UHNW principals.
            </p>
            <div className="footer-contact-info">
              <div className="footer-contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <a href="mailto:info@ipaadvisory.ae">info@ipaadvisory.ae</a>
              </div>
              <div className="footer-contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <a href="tel:+97143308898">+971 4 330 8898</a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.path} onClick={(e) => handleNavClick(e, link.path)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="footer-column">
            <h4>Services</h4>
            <ul>
              {services.map((service, idx) => (
                <li key={idx}>
                  <a href={service.path} onClick={(e) => handleNavClick(e, service.path)}>
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="footer-column">
            <h4>Our Office</h4>
            <div className="footer-address">
              <p>Burj Al Salam Tower</p>
              <p>Sheikh Zayed Road</p>
              <p>Dubai, United Arab Emirates</p>
            </div>
            <div className="footer-hours">
              <p className="footer-hours-label">Business Hours</p>
              <p>Sun - Thu: 9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p>&copy; {new Date().getFullYear()} IPA Advisory LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
