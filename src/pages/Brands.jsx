import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { brands, brandsByLetter } from '../data/catalog'

export default function Brands() {
  const [query, setQuery] = useState('')
  const groups = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return brandsByLetter()
      .map((group) => ({
        ...group,
        brands: group.brands.filter((brand) =>
          needle ? brand.name.toLowerCase().includes(needle) || brand.blurb.toLowerCase().includes(needle) : true,
        ),
      }))
      .filter((group) => group.brands.length > 0)
  }, [query])

  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
  const matches = brands.filter((brand) =>
    query.trim()
      ? brand.name.toLowerCase().includes(query.trim().toLowerCase())
      : true,
  )

  return (
    <div className="page">
      <div className="wrap">
        <p className="eyebrow">Houses</p>
        <h1>Shop by Brand</h1>
        <p className="lede">
          Search the sample houses, or move through the alphabet. These names are invented for
          browsing and will be replaced with real labels later.
        </p>

        <label className="sr-only" htmlFor="brand-search">
          Search brands
        </label>
        <input
          id="brand-search"
          className="brand-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search a house"
          autoComplete="off"
        />

        <nav className="az-nav" aria-label="Brand letters">
          {letters.map((letter) => {
            const hasBrands = brands.some((brand) => brand.letter === letter)
            return hasBrands ? (
              <a key={letter} href={`#letter-${letter}`}>
                {letter}
              </a>
            ) : (
              <span key={letter} aria-hidden="true">
                {letter}
              </span>
            )
          })}
        </nav>

        {matches.length === 0 ? (
          <div className="empty-state">
            <p>No houses matched that search.</p>
            <button className="btn btn-ghost" type="button" onClick={() => setQuery('')}>
              Clear search
            </button>
          </div>
        ) : (
          <div className="brand-letters">
            {groups.map((group) => (
              <section key={group.letter} id={`letter-${group.letter}`}>
                <h2>{group.letter}</h2>
                <ul className="brand-list">
                  {group.brands.map((brand) => (
                    <li key={brand.id}>
                      <Link to={`/shop?brand=${brand.slug}`}>
                        <strong>{brand.name}</strong>
                        <span>{brand.blurb}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
