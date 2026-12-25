import { useState } from 'react'

const MENU_ITEMS = ['Home', 'About Us', 'Features', 'Pricing']

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="header">
      <nav
        className={`navbar${isOpen ? ' is-open' : ''}`}
        aria-label="Main navigation"
        onKeyDown={(e) => e.key === 'Escape' && closeMenu()}
      >
        <a href="#home" className="logo" onClick={closeMenu}>
          <span className="logo-mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span>tutedude</span>
        </a>

        <ul className="nav-links">
          {MENU_ITEMS.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={closeMenu}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <a href="#create-account" className="cta-btn" onClick={closeMenu}>
          Create Account
        </a>

        <button
          type="button"
          className="menu-btn"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {isOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>
    </header>
  )
}
