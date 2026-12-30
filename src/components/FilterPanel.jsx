import { brandsForCategory, priceRanges, uniqueValues } from '../data/catalog'

function FilterGroup({ title, children }) {
  return (
    <fieldset className="filter-group">
      <legend>{title}</legend>
      {children}
    </fieldset>
  )
}

export default function FilterPanel({ filters, products, onChange, onClear }) {
  const brands = brandsForCategory(filters.category)
  const showShade = !filters.category || filters.category === 'cosmetics'
  const showSize = !filters.category || filters.category !== 'cosmetics'
  const shades = uniqueValues(products, (product) => product.shades)
  const sizes = uniqueValues(products, (product) => product.sizes)
  const colours = uniqueValues(products, (product) => product.colours)

  function setField(key, value) {
    onChange({ ...filters, [key]: filters[key] === value ? '' : value })
  }

  return (
    <div className="filter-panel">
      <FilterGroup title="House">
        <label className="sr-only" htmlFor="brand-select">
          Choose a brand
        </label>
        <select
          id="brand-select"
          value={filters.brand}
          onChange={(event) => onChange({ ...filters, brand: event.target.value })}
        >
          <option value="">All houses</option>
          {brands.map((brand) => (
            <option key={brand.id} value={brand.slug}>
              {brand.name}
            </option>
          ))}
        </select>
      </FilterGroup>

      <FilterGroup title="Price">
        {priceRanges.map((range) => (
          <button
            key={range.id}
            className="chip"
            type="button"
            aria-pressed={filters.price === range.id}
            onClick={() => setField('price', range.id)}
          >
            {range.label}
          </button>
        ))}
      </FilterGroup>

      {showShade && shades.length > 0 && (
        <FilterGroup title="Shade">
          <div className="swatches">
            {shades.map((shade) => (
              <button
                key={shade.id}
                className="swatch"
                type="button"
                style={{ background: shade.hex }}
                aria-pressed={filters.shade === shade.id}
                aria-label={shade.name}
                onClick={() => setField('shade', shade.id)}
              />
            ))}
          </div>
        </FilterGroup>
      )}

      {showSize && sizes.length > 0 && (
        <FilterGroup title="Size">
          {sizes.map((size) => (
            <button
              key={size.id}
              className="chip"
              type="button"
              aria-pressed={filters.size === size.id}
              onClick={() => setField('size', size.id)}
            >
              {size.name}
            </button>
          ))}
        </FilterGroup>
      )}

      {colours.length > 0 && (
        <FilterGroup title="Colour">
          <div className="swatches">
            {colours.map((colour) => (
              <button
                key={colour.id}
                className="swatch"
                type="button"
                style={{ background: colour.hex }}
                aria-pressed={filters.colour === colour.id}
                aria-label={colour.name}
                onClick={() => setField('colour', colour.id)}
              />
            ))}
          </div>
        </FilterGroup>
      )}

      <FilterGroup title="Availability">
        <button
          className="chip"
          type="button"
          aria-pressed={filters.availability === 'in-stock'}
          onClick={() => setField('availability', 'in-stock')}
        >
          In stock
        </button>
        <button
          className="chip"
          type="button"
          aria-pressed={filters.availability === 'out-of-stock'}
          onClick={() => setField('availability', 'out-of-stock')}
        >
          Out of stock
        </button>
      </FilterGroup>

      <button className="btn btn-ghost" type="button" onClick={onClear}>
        Clear filters
      </button>
    </div>
  )
}
