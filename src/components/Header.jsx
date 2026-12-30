import { NavLink } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { IconBag, IconHeart, IconMenu, IconSearch } from './Icons'
import MegaMenu from './MegaMenu'

export default function Header() {
  const { bagCount, wishlist, setBagOpen, setSearchOpen, menuOpen, setMenuOpen } = useStore()

  return (
    <>
      <header className="site-header">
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
          <NavLink className="icon-btn hide-mobile" to="/wishlist" aria-label="Wishlist">
            <IconHeart filled={wishlist.length > 0} />
            {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
          </NavLink>
          <button className="icon-btn hide-mobile" type="button" aria-label="Shopping bag" onClick={() => setBagOpen(true)}>
            <IconBag />
            {bagCount > 0 && <span className="badge">{bagCount}</span>}
          </button>
        </div>
      </header>

      <MegaMenu />

      <nav className={`mobile-nav ${menuOpen ? 'open' : ''}`} aria-label="More" inert={!menuOpen}>
        <NavLink to="/shop?category=cosmetics" onClick={() => setMenuOpen(false)}>
          Cosmetics
        </NavLink>
        <NavLink to="/shop?category=clothing" onClick={() => setMenuOpen(false)}>
          Clothing
        </NavLink>
        <NavLink to="/shop?category=footwear" onClick={() => setMenuOpen(false)}>
          Footwear
        </NavLink>
        <NavLink to="/shop?category=accessories" onClick={() => setMenuOpen(false)}>
          Accessories
        </NavLink>
        <NavLink to="/brands" onClick={() => setMenuOpen(false)}>
          Brands
        </NavLink>
        <NavLink to="/story" onClick={() => setMenuOpen(false)}>
          Our Story
        </NavLink>
        <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
          Contact
        </NavLink>
        <NavLink to="/policies" onClick={() => setMenuOpen(false)}>
          Policies
        </NavLink>
      </nav>
    </>
  )
}
