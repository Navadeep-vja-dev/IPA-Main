import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from './context/ThemeContext'
import './styles/tokens.css'
import './index.css'
import './styles/theme-light.css'
import './styles/theme-dark.css'
import './styles/base.css'
import './styles/components.css'
import './styles/sections.css'
import './styles/animations.css'
import './styles/responsive.css'
import './styles/mega-menu.css'
import './styles/homepage.css'
import './styles/inner-pages.css'
import App from './App.jsx'
import PersonPage from './pages/PersonPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import WhyIPAPage from './pages/WhyIPAPage.jsx'
import ServiceDetailPage from './pages/ServiceDetailPage.jsx'
import { getPersonBySlug } from './data/teamDetails.js'
import { getServiceBySlug } from './data/serviceDetails.js'

function Router() {
  const [path, setPath] = useState(window.location.pathname)
  const [hash, setHash] = useState(window.location.hash)
  const [transitioning, setTransitioning] = useState(false)

  useEffect(() => {
    document.body.classList.add('page-entered')
  }, [])

  useEffect(() => {
    const onPop = () => {
      setPath(window.location.pathname)
      setHash(window.location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = (to) => {
    if (to === `${path}${hash}`) return
    setTransitioning(true)
    setTimeout(() => {
      window.history.pushState({}, '', to)
      setPath(window.location.pathname)
      setHash(window.location.hash)
      window.scrollTo(0, 0)
      setTransitioning(false)
    }, 150)
  }

  const wrap = (content) => (
    <div className={transitioning ? 'route-transition' : ''}>{content}</div>
  )

  if (path === '/about' || path === '/about-us') {
    return wrap(<AboutPage navigate={navigate} />)
  }

  if (path === '/contact' || path === '/contact-us') {
    return wrap(<ContactPage navigate={navigate} />)
  }

  if (path === '/services') {
    return wrap(<ServicesPage navigate={navigate} />)
  }

  if (path.startsWith('/services/')) {
    const serviceSlug = path.split('/')[2]
    const service = getServiceBySlug(serviceSlug)
    return wrap(<ServiceDetailPage service={service} navigate={navigate} />)
  }

  if (path === '/why-ipa') {
    return wrap(<WhyIPAPage navigate={navigate} />)
  }

  const slug = path.startsWith('/leader/') ? path.split('/')[2] : null
  const person = slug ? getPersonBySlug(slug) : null

  if (person) {
    return wrap(<PersonPage person={person} navigate={navigate} />)
  }

  return wrap(<App navigate={navigate} hash={hash} />)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <Router />
    </ThemeProvider>
  </StrictMode>,
)

document.body.classList.add('page-entered')
