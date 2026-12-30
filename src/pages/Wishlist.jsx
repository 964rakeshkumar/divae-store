import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { useStore } from '../context/StoreContext'
import { products } from '../data/site'

export default function Wishlist() {
  const { wishlist } = useStore()
  const saved = products.filter((product) => wishlist.includes(product.id))

  return (
    <div className="page">
      <div className="wrap">
        <p className="eyebrow">Wishlist</p>
        <h1>Saved for later</h1>
        {saved.length === 0 ? (
          <p className="empty">
            Nothing saved yet.{' '}
            <Link to="/shop" style={{ color: 'var(--rosewood)' }}>
              Browse the collection
            </Link>
            .
          </p>
        ) : (
          <div className="product-grid" style={{ marginTop: 36 }}>
            {saved.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
