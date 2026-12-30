import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { useStore } from '../context/StoreContext'
import { products } from '../data/catalog'

export default function Wishlist() {
  const { wishlist } = useStore()
  const saved = products.filter((product) => wishlist.includes(product.id))

  return (
    <div className="page">
      <div className="wrap">
        <p className="eyebrow">Wishlist</p>
        <h1>Saved for later</h1>
        {saved.length === 0 ? (
          <div className="empty-state">
            <p>Nothing saved yet.</p>
            <p>Tap the heart on a piece you want to keep close.</p>
            <Link className="btn btn-ghost" to="/shop">
              Browse the collection
            </Link>
          </div>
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
