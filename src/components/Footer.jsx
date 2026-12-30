import { Link } from 'react-router-dom'
import { store } from '../config'
import { categories } from '../data/categories'
import ContactLinks from './ContactLinks'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <h2>Divaé</h2>
          <p>{store.tagline} Cosmetics, clothing, footwear and accessories from sample houses.</p>
          <p className="placeholder">{store.domain}</p>
        </div>
        <div>
          <h3>Shop</h3>
          <div className="footer-links">
            {categories.map((category) => (
              <Link key={category.id} to={`/shop?category=${category.slug}`}>
                {category.name}
              </Link>
            ))}
            <Link to="/brands">Shop by Brand</Link>
          </div>
        </div>
        <div>
          <h3>Visit</h3>
          <div className="footer-links">
            <Link to="/story">Our Story</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/wishlist">Wishlist</Link>
            <Link to="/policies">Policies</Link>
          </div>
        </div>
        <div>
          <h3>Stay close</h3>
          <div className="footer-links">
            <ContactLinks />
          </div>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© 2026 Divaé</span>
        <span>Sample brands, prices and photography remain placeholders.</span>
      </div>
    </footer>
  )
}
