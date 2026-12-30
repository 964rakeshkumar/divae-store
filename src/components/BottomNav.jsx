import { NavLink } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { IconBag, IconHeart } from './Icons'

function IconHome() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 11.5 12 5l8 6.5V20H4v-8.5Z" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function IconGrid() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="7" height="7" stroke="currentColor" strokeWidth="1.4" />
      <rect x="13" y="4" width="7" height="7" stroke="currentColor" strokeWidth="1.4" />
      <rect x="4" y="13" width="7" height="7" stroke="currentColor" strokeWidth="1.4" />
      <rect x="13" y="13" width="7" height="7" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function IconLabel() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12V5h7l9 9-7 7-9-9Z" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="8.5" cy="8.5" r="1.1" fill="currentColor" />
    </svg>
  )
}

export default function BottomNav() {
  const { bagCount, wishlist, setBagOpen } = useStore()

  return (
    <nav className="bottom-nav" aria-label="Mobile">
      <NavLink to="/" end>
        <IconHome />
        Home
      </NavLink>
      <NavLink to="/shop">
        <IconGrid />
        Shop
      </NavLink>
      <NavLink to="/brands">
        <IconLabel />
        Brands
      </NavLink>
      <NavLink to="/wishlist">
        <IconHeart filled={wishlist.length > 0} />
        Saved
        {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
      </NavLink>
      <button type="button" onClick={() => setBagOpen(true)}>
        <IconBag />
        Bag
        {bagCount > 0 && <span className="badge">{bagCount}</span>}
      </button>
    </nav>
  )
}
