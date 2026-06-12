import { useEffect, useRef, useState } from 'react'

function AnimateOnScroll({
  children,
  animation = 'fade-up',
  delay = 0,
  duration = 700,
  threshold = 0.2,
  className = ''
}) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold, rootMargin: '-50px 0px' }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [threshold])

  const getAnimationClass = () => {
    const base = 'animate-on-scroll'
    const animClass = `aos-${animation}`
    const visibleClass = isVisible ? 'aos-visible' : ''
    return `${base} ${animClass} ${visibleClass} ${className}`
  }

  return (
    <div
      ref={ref}
      className={getAnimationClass()}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

export default AnimateOnScroll
