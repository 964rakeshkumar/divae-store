import { NavLink } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { IconBag, IconHeart, IconMenu, IconSearch } from './Icons'

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/story', label: 'Our Story' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const { bagCount, wishlist, setBagOpen, setSearchOpen, menuOpen, setMenuOpen } = useStore()

  return (
    <>
      <header className="site-header">
        <nav className="nav-desktop" aria-label="Primary">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button
          className="icon-btn menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Open menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <IconMenu />
        </button>

        <NavLink to="/" className="logo" onClick={() => setMenuOpen(false)}>
          Divaé
        </NavLink>

        <div className="header-actions">
          <button className="icon-btn" type="button" aria-label="Search" onClick={() => setSearchOpen(true)}>
            <IconSearch />
          </button>
          <NavLink className="icon-btn" to="/wishlist" aria-label="Wishlist">
            <IconHeart filled={wishlist.length > 0} />
            {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
          </NavLink>
          <button className="icon-btn" type="button" aria-label="Shopping bag" onClick={() => setBagOpen(true)}>
            <IconBag />
            {bagCount > 0 && <span className="badge">{bagCount}</span>}
          </button>
        </div>
      </header>

      <nav
        className={`mobile-nav ${menuOpen ? 'open' : ''}`}
        aria-label="Mobile"
        inert={!menuOpen}
      >
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={() => setMenuOpen(false)}>
            {link.label}
          </NavLink>
        ))}
        <NavLink to="/policies" onClick={() => setMenuOpen(false)}>
          Policies
        </NavLink>
      </nav>
    </>
  )
}
