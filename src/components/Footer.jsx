import { Link } from 'react-router-dom'
import { brand } from '../data/site'
import ContactLinks from './ContactLinks'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <h2>Divaé</h2>
          <p>Beauty, in your own light. A new house, made with warmth and care.</p>
          <p className="placeholder">{brand.domain}</p>
        </div>
        <div>
          <h3>Visit</h3>
          <div className="footer-links">
            <Link to="/shop">Shop</Link>
            <Link to="/story">Our Story</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/wishlist">Wishlist</Link>
          </div>
        </div>
        <div>
          <h3>Policies</h3>
          <div className="footer-links">
            <Link to="/policies#shipping">Shipping</Link>
            <Link to="/policies#returns">Returns</Link>
            <Link to="/policies#privacy">Privacy</Link>
            <Link to="/policies#terms">Terms</Link>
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
        <span>Placeholders remain until details are confirmed.</span>
      </div>
    </footer>
  )
}
