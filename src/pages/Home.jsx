import { useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { categories } from '../data/categories'
import { heroImage, products, ritualImage, storyImage } from '../data/catalog'

export default function Home() {
  const bestsellers = products.filter((product) => product.bestseller).slice(0, 8)
  const [email, setEmail] = useState('')
  const [signedUp, setSignedUp] = useState(false)

  function handleSignup(event) {
    event.preventDefault()
    if (!email.trim()) return
    setSignedUp(true)
  }

  return (
    <>
      <section className="hero">
        <img src={heroImage} alt="Placeholder editorial photography" />
        <div className="hero-copy">
          <p className="eyebrow" style={{ color: 'var(--gold)' }}>
            Divaé
          </p>
          <h1>Many houses. One wardrobe.</h1>
          <Link className="btn btn-light" to="/shop">
            Shop the collection
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">The houses</p>
              <h2>Shop by world</h2>
            </div>
            <Link className="btn btn-ghost" to="/brands">
              Shop by Brand
            </Link>
          </div>
          <div className="category-worlds">
            {categories.map((category) => (
              <Link className="world-card" key={category.id} to={`/shop?category=${category.slug}`}>
                <p className="eyebrow">{category.name}</p>
                <h3>{category.short}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">The collection</p>
              <h2>Bestsellers</h2>
            </div>
            <Link className="btn btn-ghost" to="/shop">
              View all
            </Link>
          </div>
          <div className="product-grid">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap story-band">
          <div className="frame">
            <img src={storyImage} alt="Placeholder portrait photography" />
          </div>
          <div>
            <p className="eyebrow">Our story</p>
            <h2>A quieter way to get ready</h2>
            <p className="lede">
              Divaé began as a beauty house and now gathers cosmetics, clothing, footwear and
              accessories from several sample labels.
            </p>
            <p className="lede">
              Brand names, prices and pictures on this site are placeholders until the real houses
              are confirmed.
            </p>
            <Link className="btn btn-ghost" to="/story">
              Read our story
            </Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap story-band">
          <div>
            <p className="eyebrow">The ritual</p>
            <h2>Soft light, close to the skin</h2>
            <p className="lede">
              We believe getting ready can be gentle. A few well-chosen pieces. A moment that
              belongs to you.
            </p>
          </div>
          <div className="frame">
            <img src={ritualImage} alt="Placeholder skincare photography" />
          </div>
        </div>
      </section>

      <section className="signup">
        <div className="wrap signup-inner">
          <div>
            <p className="eyebrow">Letters from Divaé</p>
            <h2>Stay close</h2>
            <p className="lede">
              Leave your email, and we will write when the collection is ready. Only when there is
              something worth sharing.
            </p>
          </div>
          <form onSubmit={handleSignup}>
            <div className="form-row">
              <label className="sr-only" htmlFor="home-email">
                Email address
              </label>
              <input
                id="home-email"
                type="email"
                required
                placeholder="Your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <button className="btn btn-primary" type="submit">
                Sign up
              </button>
            </div>
            {signedUp ? (
              <p className="success">Thank you. We will write when there is news.</p>
            ) : (
              <p className="form-note">[Email sign-up — to be connected]</p>
            )}
          </form>
        </div>
      </section>
    </>
  )
}
