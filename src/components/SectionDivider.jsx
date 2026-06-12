function SectionDivider({ variant = 'default' }) {
  return (
    <div className={`exec-divider exec-divider--${variant}`} aria-hidden="true">
      <div className="exec-divider-inner">
        <span className="exec-divider-gem"></span>
        <span className="exec-divider-line"></span>
        <span className="exec-divider-gem"></span>
      </div>
    </div>
  )
}

export default SectionDivider
