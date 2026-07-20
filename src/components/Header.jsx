import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import './Header.css'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Innovation', to: '/innovation' },
  { label: 'Manufacturing', to: '/manufacturing' },
  { label: 'Partner With Us', to: '/partner' },
  { label: 'Products', to: '/products' },
]

export default function Header() {
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    lastY.current = window.scrollY
    let raf = 0

    const update = () => {
      raf = 0
      const y = window.scrollY
      // Solid (cream) once we've left the full-screen hero.
      setSolid(y > (window.innerHeight || 800) - 90)
      // Reveal on scroll up, hide on scroll down (past a small threshold).
      if (y > lastY.current && y > 120) setHidden(true)
      else if (y < lastY.current) setHidden(false)
      lastY.current = y
    }

    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const isHidden = hidden && !open

  return (
    <header
      className={`site-header ${isHidden ? 'is-hidden' : ''} ${solid ? 'is-solid' : ''}`}
    >
      <div className="site-header__bar">
        <Link to="/" className="site-header__brand" onClick={() => setOpen(false)}>
          <img src="/images/zeovus_food_brand_logo-100.webp" alt="Zeovus Food" />
        </Link>

        <nav className="site-header__nav">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => `pill-btn pill-btn--nav ${isActive ? 'is-active' : ''}`}
                >
                  <span className="pill-btn__label">{link.label}</span>
                  <span className="pill-btn__circle" aria-hidden="true" />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <Link to="/contact" className="pill-btn">
            <span className="pill-btn__label">Get in Touch</span>
            <span className="pill-btn__circle" aria-hidden="true" />
          </Link>

          <button
            type="button"
            className={`nav-toggle ${open ? 'is-open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile: links drop down under the bar (no sidebar) */}
      <div className={`site-header__drawer ${open ? 'is-open' : ''}`}>
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <Link to={link.to} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
