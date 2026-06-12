import { useState, useEffect, useRef, useMemo } from "react";
import Logo from "./Logo";
import { Menu, Close } from "./Icons";
import { buildMegaMenuItems, buildMobileAccordionItems, navMenuServices } from "../data/navServices";
import ThemeToggle from "./ThemeToggle";

function Navigation({ navigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [openMobileService, setOpenMobileService] = useState(null);
  const currentPath = window.location.pathname;
  const dropdownTimeoutRef = useRef(null);
  const closeDelayRef = useRef(null);
  const megaMenuGroups = useMemo(() => buildMegaMenuItems(navMenuServices), []);
  const mobileAccordionItems = useMemo(() => buildMobileAccordionItems(navMenuServices), []);

  const handleDropdownEnter = () => {
    if (closeDelayRef.current) {
      clearTimeout(closeDelayRef.current);
      closeDelayRef.current = null;
    }
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    dropdownTimeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(true);
    }, 120);
  };

  const handleDropdownLeave = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    closeDelayRef.current = setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 220);
  };

  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
      if (closeDelayRef.current) clearTimeout(closeDelayRef.current);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 992) {
        setMobileMenuOpen(false);
        setMobileServicesOpen(false);
        setOpenMobileService(null);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (path) => {
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
    setOpenMobileService(null);
    navigate(path);
  };

  const scrollTo = (id) => {
    if (navigate && window.location.pathname !== "/") {
      navigate(`/#${id}`);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav className={scrolled ? "scrolled" : ""}>
        <div
          className="logo"
          role="button"
          tabIndex={0}
          onClick={() => {
            setMobileMenuOpen(false);
            if (navigate && window.location.pathname !== "/") {
              navigate("/");
            } else {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setMobileMenuOpen(false);
              if (navigate && window.location.pathname !== "/") {
                navigate("/");
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }
          }}
        >
          <Logo />
        </div>
        <ul className="nav-links">
          <li>
            <a
              href="/about"
              className={currentPath === "/about" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                navigate("/about");
              }}
            >
              About
            </a>
          </li>
          <li
            className="has-dropdown services-nav-item"
            onMouseEnter={handleDropdownEnter}
            onMouseLeave={handleDropdownLeave}
          >
            <a
              href="/services"
              className={currentPath === "/services" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                navigate("/services");
              }}
            >
              Services
            </a>
            <div className={`services-dropdown mega-menu ${servicesDropdownOpen ? "open" : ""}`}>
              <div className="mega-menu-inner">
                {megaMenuGroups.map((group) => (
                  <div className="mega-menu-column" key={group.heading}>
                    <h3 className="mega-menu-heading">{group.heading}</h3>
                    <div className="mega-menu-cards">
                      {group.items.map((service) => (
                        <a
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          className="mega-menu-card"
                          onClick={(e) => {
                            e.preventDefault();
                            setServicesDropdownOpen(false);
                            navigate(`/services/${service.slug}`);
                          }}
                        >
                          <div className="mega-menu-card-image">
                            <img
                              src={service.image}
                              alt=""
                              loading="lazy"
                              decoding="async"
                            />
                          </div>
                          <div className="mega-menu-card-body">
                            <h4>{service.label}</h4>
                            <p>{service.description}</p>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="mega-menu-footer">
                  <a
                    href="/services"
                    className="mega-menu-view-all"
                    onClick={(e) => {
                      e.preventDefault();
                      setServicesDropdownOpen(false);
                      navigate("/services");
                    }}
                  >
                    View All Services
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </li>
          <li>
            <a
              href="/why-ipa"
              className={currentPath === "/why-ipa" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                navigate("/why-ipa");
              }}
            >
              Why IPA
            </a>
          </li>
          <li>
            <a
              href="/contact"
              className={currentPath === "/contact" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                navigate("/contact");
              }}
            >
              Contact
            </a>
          </li>
        </ul>
        <div className="nav-actions">
          <ThemeToggle />
          <a
            href="/contact"
            className="nav-cta"
            onClick={(e) => {
              e.preventDefault();
              navigate("/contact");
            }}
          >
            Request Consultation
          </a>
        </div>
        <button
          className={`mobile-btn ${mobileMenuOpen ? "hidden" : ""}`}
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu />
        </button>
      </nav>

      {/* Mobile Menu - Full Screen */}
      <div className={`mobile-menu ${mobileMenuOpen ? "open" : ""}`}>
        <div className="mobile-menu-header">
          <div className="mobile-menu-logo">
            <Logo />
          </div>
          <div className="mobile-menu-header-actions">
            <ThemeToggle />
            <button
              className="mobile-close-btn"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <Close />
            </button>
          </div>
        </div>

        <div className="mobile-menu-content">
          <ul className="mobile-nav-links">
            <li>
              <a
                href="/"
                className={currentPath === "/" ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("/");
                }}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="/about"
                className={currentPath === "/about" ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("/about");
                }}
              >
                About
              </a>
            </li>
            <li className="mobile-services-item">
              <div className="mobile-services-header">
                <a
                  href="/services"
                  className={currentPath === "/services" ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick("/services");
                  }}
                >
                  Services
                </a>
                <button
                  className={`mobile-services-toggle ${mobileServicesOpen ? "open" : ""}`}
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  aria-label="Toggle services menu"
                  aria-expanded={mobileServicesOpen}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>
              </div>
              <div className={`mobile-services-list ${mobileServicesOpen ? "open" : ""}`}>
                <div className="mobile-mega-accordion">
                  {mobileAccordionItems.map((service) => {
                    const isOpen = openMobileService === service.slug;

                    return (
                      <div className="mobile-mega-group" key={service.slug}>
                        <button
                          type="button"
                          className={`mobile-mega-group-toggle ${isOpen ? "open" : ""}`}
                          onClick={() => setOpenMobileService(isOpen ? null : service.slug)}
                          aria-expanded={isOpen}
                        >
                          {service.label}
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <polyline points="6 9 12 15 18 9"></polyline>
                          </svg>
                        </button>
                        <div className={`mobile-mega-group-items ${isOpen ? "open" : ""}`}>
                          {service.description ? (
                            <p className="mobile-mega-service-desc">{service.description}</p>
                          ) : null}
                          <a
                            href={`/services/${service.slug}`}
                            className="mobile-service-link"
                            onClick={(e) => {
                              e.preventDefault();
                              handleNavClick(`/services/${service.slug}`);
                            }}
                          >
                            Learn more
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </li>
            <li>
              <a
                href="/why-ipa"
                className={currentPath === "/why-ipa" ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("/why-ipa");
                }}
              >
                Why IPA
              </a>
            </li>
            <li>
              <a
                href="/contact"
                className={currentPath === "/contact" ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("/contact");
                }}
              >
                Contact
              </a>
            </li>
          </ul>

          <div className="mobile-menu-footer">
            <a
              href="/contact"
              className="mobile-nav-cta"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("/contact");
              }}
            >
              Request Consultation
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navigation;
