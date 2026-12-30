import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { formatPrice, productBrand } from '../data/catalog'
import { bagOrderMessage, whatsappUrl } from '../lib/whatsapp'
import { IconClose } from './Icons'

export default function BagDrawer() {
  const { bagOpen, setBagOpen, bagItems, bagTotal, updateQuantity, removeFromBag } = useStore()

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
            <div className="empty-state">
              <p>Your bag is empty.</p>
              <p>When you are ready, the collection is waiting.</p>
              <Link className="btn btn-ghost" to="/shop" onClick={() => setBagOpen(false)}>
                Browse the shop
              </Link>
            </div>
          ) : (
            bagItems.map((item) => (
              <div className="bag-line" key={[item.productId, item.shadeId, item.sizeId, item.colourId].join('-')}>
                <img src={item.product.images[0]} alt="" />
                <div>
                  <strong>{item.product.name}</strong>
                  <p>{productBrand(item.product)?.name}</p>
                  {item.variant && <p>{item.variant}</p>}
                  <p>{formatPrice(item.product.price)}</p>
                  <div className="qty">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => updateQuantity(item, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => updateQuantity(item, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <button type="button" onClick={() => removeFromBag(item)}>
                  Remove
                </button>
              </div>
            ))
          )}
        </div>
        <div className="drawer-foot">
          <p>Total {formatPrice(bagTotal)}</p>
          {bagItems.length > 0 && (
            <a
              className="btn btn-whatsapp"
              href={whatsappUrl(bagOrderMessage(bagItems))}
              target="_blank"
              rel="noreferrer"
            >
              Order on WhatsApp
            </a>
          )}
          <Link className="btn btn-primary" to="/checkout" onClick={() => setBagOpen(false)}>
            Secure checkout
          </Link>
        </div>
      </aside>
    </>
  )
}
