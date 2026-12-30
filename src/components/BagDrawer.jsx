import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { IconClose } from './Icons'

export default function BagDrawer() {
  const { bagOpen, setBagOpen, bagItems, updateQuantity, removeFromBag } = useStore()

  return (
    <>
      <div className={`overlay ${bagOpen ? 'open' : ''}`} onClick={() => setBagOpen(false)} />
      <aside
        className={`drawer ${bagOpen ? 'open' : ''}`}
        aria-hidden={!bagOpen}
        inert={!bagOpen}
        aria-label="Shopping bag"
      >
        <div className="panel-head">
          <h2>Your bag</h2>
          <button className="icon-btn" type="button" aria-label="Close bag" onClick={() => setBagOpen(false)}>
            <IconClose />
          </button>
        </div>
        <div className="drawer-body">
          {bagItems.length === 0 ? (
            <p className="empty">Your bag is empty. When you are ready, the collection is waiting.</p>
          ) : (
            bagItems.map((item) => (
              <div className="bag-line" key={`${item.productId}-${item.shadeId}`}>
                <img src={item.product.images[0]} alt="" />
                <div>
                  <strong>{item.product.name}</strong>
                  <p className="placeholder">{item.shade.name}</p>
                  <p className="placeholder">{item.product.price}</p>
                  <div className="qty">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => updateQuantity(item.productId, item.shadeId, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => updateQuantity(item.productId, item.shadeId, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <button type="button" onClick={() => removeFromBag(item.productId, item.shadeId)}>
                  Remove
                </button>
              </div>
            ))
          )}
        </div>
        <div className="drawer-foot">
          <p>
            Total <span className="placeholder">[Total]</span>
          </p>
          <Link className="btn btn-primary" to="/checkout" onClick={() => setBagOpen(false)}>
            Secure checkout
          </Link>
        </div>
      </aside>
    </>
  )
}
