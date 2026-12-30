import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { categories, products } from '../data/site'

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const initial = params.get('category')
  const [filter, setFilter] = useState(categories.includes(initial) ? initial : 'All')

  const visible = useMemo(
    () => (filter === 'All' ? products : products.filter((product) => product.category === filter)),
    [filter],
  )

  function choose(next) {
    setFilter(next)
    if (next === 'All') {
      setParams({})
    } else {
      setParams({ category: next })
    }
  }

  return (
    <div className="page">
      <div className="wrap">
        <p className="eyebrow">Shop</p>
        <h1>The collection</h1>
        <p className="lede">
          Lips, face, eyes and skin. Each piece is listed with a placeholder until names, shades
          and prices are confirmed.
        </p>
        <div className="filters" role="group" aria-label="Filter by category">
          {['All', ...categories].map((category) => (
            <button
              key={category}
              className="chip"
              type="button"
              aria-pressed={filter === category}
              onClick={() => choose(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="product-grid">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}
