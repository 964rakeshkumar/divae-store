import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import FilterPanel from '../components/FilterPanel'
import ProductCard from '../components/ProductCard'
import {
  filterProducts,
  getBrand,
  getCategory,
  getSubcategory,
  parseShopParams,
  products,
  shopSearchParams,
  sortOptions,
} from '../data/catalog'
import { IconClose } from '../components/Icons'

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const filters = parseShopParams(params)
  const category = getCategory(filters.category)
  const subcategory = getSubcategory(filters.category, filters.sub)
  const brand = getBrand(filters.brand)
  const [sheetOpen, setSheetOpen] = useState(false)

  const visible = useMemo(() => filterProducts(filters), [filters])
  const scope = useMemo(
    () =>
      products.filter((product) => {
        if (filters.category && product.categoryId !== filters.category) return false
        if (filters.sub && product.subcategoryId !== filters.sub) return false
        return true
      }),
    [filters.category, filters.sub],
  )

  const title = subcategory?.name || brand?.name || category?.name || 'The collection'
  const activeCount = ['brand', 'price', 'size', 'shade', 'colour', 'availability'].filter(
    (key) => filters[key],
  ).length

  useEffect(() => {
    if (!sheetOpen) return undefined
    function onKey(event) {
      if (event.key === 'Escape') setSheetOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [sheetOpen])

  function updateFilters(next) {
    setParams(shopSearchParams(next))
  }

  function clearFilters() {
    updateFilters({
      category: filters.category,
      sub: filters.sub,
      q: filters.q,
      sort: filters.sort,
    })
  }

  return (
    <div className="page shop-page">
      <div className="wrap">
        <p className="eyebrow">Shop</p>
        <h1>{title}</h1>
        <p className="lede">
          Filter by house, price, shade, size, colour and availability. Your choices stay in the
          address so you can share the edit.
        </p>

        <div className="shop-toolbar">
          <label className="shop-search">
            <span className="sr-only">Search this collection</span>
            <input
              value={filters.q}
              onChange={(event) => updateFilters({ ...filters, q: event.target.value })}
              placeholder="Search this collection"
            />
          </label>
          <label className="shop-sort">
            <span>Sort</span>
            <select
              value={filters.sort}
              onChange={(event) => updateFilters({ ...filters, sort: event.target.value })}
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <button className="btn btn-ghost filter-toggle" type="button" onClick={() => setSheetOpen(true)}>
            Filters{activeCount ? ` (${activeCount})` : ''}
          </button>
        </div>

        <div className="shop-layout">
          <aside className="shop-filters" aria-label="Product filters">
            <FilterPanel
              filters={filters}
              products={scope}
              onChange={updateFilters}
              onClear={clearFilters}
            />
          </aside>

          <div>
            <p className="result-count">
              {visible.length} {visible.length === 1 ? 'piece' : 'pieces'}
            </p>
            {visible.length === 0 ? (
              <div className="empty-state">
                <p>Nothing matched these filters.</p>
                <p>Clear a shade, size or house, or return to the full collection.</p>
                <div className="form-row">
                  <button className="btn btn-ghost" type="button" onClick={clearFilters}>
                    Clear filters
                  </button>
                  <Link className="btn btn-primary" to="/shop">
                    View all
                  </Link>
                </div>
              </div>
            ) : (
              <div className="product-grid shop-grid" key={params.toString()}>
                {visible.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={`overlay ${sheetOpen ? 'open' : ''}`} onClick={() => setSheetOpen(false)} />
      <div
        className={`filter-sheet ${sheetOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Filters"
        aria-hidden={!sheetOpen}
        inert={!sheetOpen}
      >
        <div className="panel-head">
          <h2>Filters</h2>
          <button className="icon-btn" type="button" aria-label="Close filters" onClick={() => setSheetOpen(false)}>
            <IconClose />
          </button>
        </div>
        <div className="filter-sheet-body">
          <FilterPanel
            filters={filters}
            products={scope}
            onChange={updateFilters}
            onClear={clearFilters}
          />
        </div>
        <div className="drawer-foot">
          <button className="btn btn-primary" type="button" onClick={() => setSheetOpen(false)}>
            Show {visible.length} {visible.length === 1 ? 'piece' : 'pieces'}
          </button>
        </div>
      </div>
    </div>
  )
}
