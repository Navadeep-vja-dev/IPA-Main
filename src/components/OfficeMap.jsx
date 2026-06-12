import { useEffect, useRef, useState } from 'react'

const OFFICE = {
  name: 'Burj Al Salam, Dubai',
  lines: ['Sheikh Zayed Road', 'Trade Centre First', 'Dubai, UAE'],
  query: 'Burj Al Salam Tower, Sheikh Zayed Road, Trade Centre First, Dubai, UAE',
  embedQuery: 'Burj+Al+Salam+Tower,+Sheikh+Zayed+Road,+Trade+Centre+First,+Dubai,+UAE',
}

const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(OFFICE.query)}`
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(OFFICE.query)}`
const EMBED_URL = `https://maps.google.com/maps?q=${OFFICE.embedQuery}&hl=en&z=16&output=embed`

function OfficeMap() {
  const containerRef = useRef(null)
  const [shouldLoad, setShouldLoad] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const node = containerRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '120px', threshold: 0.01 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      className="contact-map-section"
      ref={containerRef}
      role="region"
      aria-label="IPA Advisory office location map"
    >
      <div className={`contact-map-card ${isLoaded ? 'is-loaded' : ''}`}>
        <div className="contact-map-frame" aria-hidden={!shouldLoad}>
          {!isLoaded && (
            <div className="contact-map-skeleton" aria-live="polite" aria-busy={shouldLoad && !isLoaded}>
              <div className="contact-map-skeleton-pin" />
              <span className="contact-map-skeleton-text">Loading map…</span>
            </div>
          )}

          {shouldLoad && (
            <iframe
              className={`contact-map-iframe ${isLoaded ? 'is-visible' : ''}`}
              title="IPA Advisory office location — Burj Al Salam, Sheikh Zayed Road, Dubai"
              src={EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              onLoad={() => setIsLoaded(true)}
            />
          )}
        </div>

        <div className="contact-map-info-card">
          <span className="contact-map-label">Location</span>
          <h4>{OFFICE.name}</h4>
          {OFFICE.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <div className="contact-map-actions">
            <a
              href={DIRECTIONS_URL}
              className="contact-map-btn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get directions to IPA Advisory office in Google Maps"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="3 11 22 2 13 21 11 13 3 11" />
              </svg>
              Get Directions
            </a>
            <a
              href={MAPS_URL}
              className="contact-map-btn contact-map-btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open IPA Advisory office location in Google Maps"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OfficeMap
