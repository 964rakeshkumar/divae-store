import { Link, useSearchParams } from 'react-router-dom'
import { getCategory } from '../data/catalog'

export default function SubcategoryChips() {
  const [params] = useSearchParams()
  const category = getCategory(params.get('category') || '')
  const active = params.get('sub') || ''

  if (!category) return null

  function href(sub) {
    const next = new URLSearchParams(params)
    if (sub) next.set('sub', sub)
    else next.delete('sub')
    const query = next.toString()
    return query ? `/shop?${query}` : '/shop'
  }

  return (
    <div className="chip-scroller" role="group" aria-label={`${category.name} edits`}>
      <Link className="chip" to={href('')} aria-current={!active ? 'true' : undefined}>
        All {category.name}
      </Link>
      {category.subcategories.map((entry) => (
        <Link
          key={entry.id}
          className="chip"
          to={href(entry.slug)}
          aria-current={active === entry.slug ? 'true' : undefined}
        >
          {entry.name}
        </Link>
      ))}
    </div>
  )
}
