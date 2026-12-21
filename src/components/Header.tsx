import { NavLink, Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { contact } from '../data/contact'
import './Header.css'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About', end: false },
  { to: '/catalog', label: 'Product Categories', end: false },
  { to: '/corporate-solutions', label: 'Corporate Solutions', end: false },
  { to: '/contact', label: 'Contact us', end: false },
]

function isDarkHeroRoute(pathname: string): boolean {
  if (pathname === '/' || pathname === '') return true
  // Category hero pages use a dark image overlay
  if (/^\/catalog\/[^/]+$/.test(pathname)) return true
  return false
}

export function Header() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const onDark = isDarkHeroRoute(location.pathname)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const headerClass = [
    'site-header',
    scrolled ? 'is-scrolled' : '',
    onDark && !scrolled ? 'is-on-dark' : 'is-on-light',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={headerClass}>
      <div className="site-header__inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand__mark" aria-hidden="true" />
          <span className="brand__text">
            <span className="brand__name">{contact.company}</span>
            <span className="brand__tag">Corporate Gifting</span>
          </span>
        </Link>

        <button
          type="button"
          className={`nav-toggle ${open ? 'is-open' : ''}`}
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>

        <nav
          id="primary-nav"
          className={`primary-nav ${open ? 'is-open' : ''}`}
          aria-label="Primary"
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `primary-nav__link ${isActive ? 'is-active' : ''}`
              }
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/enquire"
            className="btn btn--brass primary-nav__cta"
            onClick={() => setOpen(false)}
          >
            Reach out
          </Link>
        </nav>
      </div>
    </header>
  )
}
