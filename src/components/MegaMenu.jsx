import { useEffect, useId, useRef, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { categories } from '../data/categories'
import { featuredBrands } from '../data/catalog'

export default function MegaMenu() {
  const [openId, setOpenId] = useState('')
  const wrapRef = useRef(null)
  const menuId = useId()
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  const activeCategory = pathname === '/shop' ? params.get('category') || '' : ''
  const openCategory = categories.find((category) => category.id === openId)

  useEffect(() => {
    function onKey(event) {
      if (event.key === 'Escape') setOpenId('')
    }
    function onPointer(event) {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) setOpenId('')
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [])

  return (
    <div className="mega-wrap" ref={wrapRef} onMouseLeave={() => setOpenId('')}>
      <nav className="nav-desktop" aria-label="Primary">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/shop?category=${category.slug}`}
            className={`mega-trigger ${openId === category.id || activeCategory === category.slug ? 'open' : ''}`}
            aria-expanded={openId === category.id}
            aria-controls={menuId}
            aria-current={activeCategory === category.slug ? 'page' : undefined}
            onMouseEnter={() => setOpenId(category.id)}
            onFocus={() => setOpenId(category.id)}
            onClick={() => setOpenId('')}
          >
            {category.name}
          </Link>
        ))}
        <Link
          to="/brands"
          className={pathname === '/brands' ? 'active' : undefined}
          onMouseEnter={() => setOpenId('')}
        >
          Brands
        </Link>
        <Link
          to="/story"
          className={pathname === '/story' ? 'active' : undefined}
          onMouseEnter={() => setOpenId('')}
        >
          Our Story
        </Link>
      </nav>

      <div id={menuId} className={`mega-menu ${openCategory ? 'open' : ''}`} hidden={!openCategory}>
        {openCategory && (
          <div className="wrap mega-grid">
            <div>
              <p className="eyebrow">{openCategory.name}</p>
              <h2>{openCategory.short}</h2>
              <div className="mega-links">
                <Link to={`/shop?category=${openCategory.slug}`} onClick={() => setOpenId('')}>
                  Shop all {openCategory.name}
                </Link>
                {openCategory.subcategories.map((entry) => (
                  <Link
                    key={entry.id}
                    to={`/shop?category=${openCategory.slug}&sub=${entry.slug}`}
                    onClick={() => setOpenId('')}
                  >
                    {entry.name}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="eyebrow">Featured houses</p>
              <div className="mega-brands">
                {featuredBrands(openCategory.id).map((brand) => (
                  <Link
                    key={brand.id}
                    className="mega-brand"
                    to={`/shop?category=${openCategory.slug}&brand=${brand.slug}`}
                    onClick={() => setOpenId('')}
                  >
                    <strong>{brand.name}</strong>
                    <span>{brand.blurb}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
