import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { formatPrice, productBrand, searchProducts } from '../data/catalog'
import { IconClose } from './Icons'

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore()
  const [query, setQuery] = useState('')
  const results = useMemo(() => searchProducts(query), [query])

  function close() {
    setSearchOpen(false)
    setQuery('')
  }

  return (
    <>
      <div className={`overlay ${searchOpen ? 'open' : ''}`} onClick={close} />
      <div
        className={`search-panel ${searchOpen ? 'open' : ''}`}
        role="dialog"
        aria-label="Search"
        aria-hidden={!searchOpen}
        inert={!searchOpen}
      >
        <div className="wrap">
          <div className="panel-head" style={{ paddingLeft: 0, paddingRight: 0 }}>
            <h2>Search</h2>
            <button className="icon-btn" type="button" aria-label="Close search" onClick={close}>
              <IconClose />
            </button>
          </div>
          <label className="sr-only" htmlFor="site-search">
            Search products and brands
          </label>
          <input
            id="site-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products, brands or categories"
            autoComplete="off"
            style={{ width: '100%', padding: '14px 16px', border: '1px solid var(--line)', background: 'white' }}
          />
          <div className="search-results">
            {query && results.length === 0 && (
              <p className="empty">Nothing matched that search. Try a brand, shade or category.</p>
            )}
            {results.map((product) => (
              <Link className="search-hit" key={product.id} to={`/product/${product.slug}`} onClick={close}>
                <img src={product.images[0]} alt="" />
                <div>
                  <strong>{product.name}</strong>
                  <p>
                    {productBrand(product)?.name} · {formatPrice(product.price)}
                  </p>
                </div>
              </Link>
            ))}
            {query && (
              <Link className="btn btn-ghost" to={`/shop?q=${encodeURIComponent(query)}`} onClick={close}>
                See all results
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
