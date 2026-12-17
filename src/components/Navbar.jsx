import { useState } from 'react'
import {
  CalendarDays,
  ChefHat,
  Menu as MenuIcon,
  ShoppingBag,
  X,
} from 'lucide-react'

function Navbar({ restaurantName, links, cartCount, onCartClick }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState(() => window.location.hash || '#home')

  function handleNavigation(href) {
    setActiveLink(href)
    setMenuOpen(false)
  }

  return (
    <header className="navbar">
      <nav className="navbar__inner" aria-label="Main navigation">
        <a
          className="brand"
          href="#home"
          aria-label={`${restaurantName} home`}
          onClick={() => handleNavigation('#home')}
        >
          <ChefHat className="brand__mark" size={29} strokeWidth={1.35} />
          <span className="brand__copy">
            <span>{restaurantName}</span>
            <small>Dine · Enjoy · Repeat</small>
          </span>
        </a>
        <ul className={`navbar__links${menuOpen ? ' navbar__links--open' : ''}`}>
          {links.map((link) => (
            <li key={link.href}>
              <a
                className={activeLink === link.href ? 'navbar__link--active' : ''}
                href={link.href}
                aria-current={activeLink === link.href ? 'location' : undefined}
                onClick={() => handleNavigation(link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="navbar__cart"
          type="button"
          aria-label={`Open shopping bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'} in cart`}
          aria-haspopup="dialog"
          onClick={onCartClick}
        >
          <ShoppingBag size={16} strokeWidth={1.7} aria-hidden="true" />
          <span aria-live="polite" aria-atomic="true">{cartCount}</span>
        </button>
        <a
          className="navbar__reserve"
          href="#reservation"
          onClick={() => handleNavigation('#reservation')}
        >
          <CalendarDays size={15} />
          <span>Reserve a table</span>
        </a>
        <button
          className="navbar__toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X size={21} /> : <MenuIcon size={21} />}
        </button>
      </nav>
    </header>
  )
}

export default Navbar
