import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import {
  formatPrice,
  productBrand,
  productCategory,
  productSubcategory,
} from '../data/catalog'
import { IconHeart } from './Icons'

export default function ProductCard({ product }) {
  const { isWishlisted, toggleWishlist } = useStore()
  const wished = isWishlisted(product.id)
  const brand = productBrand(product)
  const category = productCategory(product)
  const subcategory = productSubcategory(product)

  return (
    <article className="product-card">
      <div className="product-media">
        <Link to={`/product/${product.slug}`} aria-label={`${brand?.name} ${product.name}`}>
          <img src={product.images[0]} alt={`${product.name} — placeholder photography`} />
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
        <p className="eyebrow">
          {brand?.name} · {subcategory?.name || category?.name}
        </p>
        <h3>
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <p>{formatPrice(product.price)}</p>
        {!product.inStock && <p className="stock-flag">Out of stock</p>}
      </div>
    </article>
  )
}
