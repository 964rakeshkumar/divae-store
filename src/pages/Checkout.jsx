import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { formatPrice, productBrand } from '../data/catalog'

export default function Checkout() {
  const { bagItems, bagTotal, clearBag } = useStore()
  const [placed, setPlaced] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setPlaced(true)
    clearBag()
  }

  if (placed) {
    return (
      <div className="page">
        <div className="wrap">
          <p className="eyebrow">Checkout</p>
          <h1>Thank you</h1>
          <p className="lede">
            This order is a preview. [Payment confirmation — to be connected] once secure checkout
            is live.
          </p>
          <Link className="btn btn-primary" to="/shop">
            Return to shop
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="wrap">
        <p className="eyebrow">Checkout</p>
        <h1>Secure checkout</h1>
        <p className="lede">Your details stay on this page until a payment provider is connected.</p>

        {bagItems.length === 0 ? (
          <div className="empty-state">
            <p>Your bag is empty.</p>
            <Link className="btn btn-ghost" to="/shop">
              Shop the collection
            </Link>
          </div>
        ) : (
          <div className="checkout-grid" style={{ marginTop: 36 }}>
            <form onSubmit={handleSubmit}>
              <div className="secure-note">
                <strong>Secure checkout</strong>
                <p style={{ margin: '8px 0 0' }}>
                  This page is served for a private order flow. Card payment will run through{' '}
                  <span className="placeholder">[Payment provider — to be added]</span>. Full card
                  numbers will not be stored on Divaé.
                </p>
              </div>

              <h2>Delivery</h2>
              <div className="field">
                <label htmlFor="full-name">Full name</label>
                <input id="full-name" required />
              </div>
              <div className="field">
                <label htmlFor="checkout-email">Email</label>
                <input id="checkout-email" type="email" required />
              </div>
              <div className="field">
                <label htmlFor="address">Address</label>
                <input id="address" required />
              </div>
              <div className="field">
                <label htmlFor="city">City</label>
                <input id="city" required />
              </div>
              <div className="field">
                <label htmlFor="postcode">Postcode</label>
                <input id="postcode" required />
              </div>

              <h2>Payment</h2>
              <div className="field">
                <label htmlFor="card-name">Name on card</label>
                <input id="card-name" required placeholder="[Cardholder name]" />
              </div>
              <div className="field">
                <label htmlFor="card-number">Card number</label>
                <input id="card-number" required placeholder="[Payment provider field]" inputMode="numeric" />
              </div>
              <p className="form-note">[Secure payment fields — to be connected]</p>
              <button className="btn btn-primary" type="submit">
                Place order
              </button>
            </form>

            <aside className="summary-card">
              <h2>Your bag</h2>
              {bagItems.map((item) => (
                <p key={[item.productId, item.shadeId, item.sizeId, item.colourId].join('-')}>
                  {productBrand(item.product)?.name} · {item.product.name}
                  {item.variant ? ` · ${item.variant}` : ''} × {item.quantity}
                  <br />
                  {formatPrice(item.product.price)}
                </p>
              ))}
              <p>Total {formatPrice(bagTotal)}</p>
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}
