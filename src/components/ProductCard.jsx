import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { IconHeart } from './Icons'

export default function ProductCard({ product }) {
  const { isWishlisted, toggleWishlist } = useStore()
  const wished = isWishlisted(product.id)

  return (
    <article className="product-card">
      <div className="product-media">
        <Link to={`/product/${product.slug}`} aria-label={product.name}>
          <img src={product.images[0]} alt={`${product.name} — product photography placeholder`} />
        </Link>
        <button
          className="wish-btn"
          type="button"
          aria-pressed={wished}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          onClick={() => toggleWishlist(product.id)}
        >
          <IconHeart filled={wished} />
        </button>
      </div>
      <div className="product-meta">
        <p className="eyebrow">{product.category}</p>
        <h3>
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="placeholder">{product.price}</p>
      </div>
    </article>
  )
}
