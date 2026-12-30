import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { getProduct } from '../data/site'

export default function Product() {
  const { slug } = useParams()
  const product = getProduct(slug)
  const { addToBag, isWishlisted, toggleWishlist } = useStore()
  const [imageIndex, setImageIndex] = useState(0)
  const [shadeId, setShadeId] = useState(product?.shades[0]?.id)
  const shade = useMemo(
    () => product?.shades.find((entry) => entry.id === shadeId) || product?.shades[0],
    [product, shadeId],
  )

  if (!product) {
    return (
      <div className="page">
        <div className="wrap">
          <h1>This piece is not in the collection</h1>
          <Link className="btn btn-ghost" to="/shop">
            Return to shop
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="wrap product-page">
        <div>
          <div className="gallery-main">
            <img
              src={product.images[imageIndex]}
              alt={`${product.name} — product photography placeholder`}
            />
          </div>
          <div className="thumbs">
            {product.images.map((image, index) => (
              <button
                key={image}
                type="button"
                aria-current={imageIndex === index ? 'true' : undefined}
                aria-label={`View photo ${index + 1}`}
                onClick={() => setImageIndex(index)}
              >
                <img src={image} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="price placeholder">{product.price}</p>
          <p className="lede">{product.description}</p>

          <p className="eyebrow" style={{ marginTop: 28 }}>
            Shade
          </p>
          <div className="swatches">
            {product.shades.map((entry) => (
              <button
                key={entry.id}
                className="swatch"
                type="button"
                style={{ background: entry.hex }}
                aria-pressed={shade?.id === entry.id}
                aria-label={entry.name}
                onClick={() => setShadeId(entry.id)}
              />
            ))}
          </div>
          <p className="shade-name placeholder">{shade?.name}</p>

          <div className="form-row">
            <button
              className="btn btn-primary"
              type="button"
              onClick={() => addToBag({ productId: product.id, shadeId: shade.id })}
            >
              Add to Bag
            </button>
            <button
              className="btn btn-ghost"
              type="button"
              onClick={() => toggleWishlist(product.id)}
            >
              {isWishlisted(product.id) ? 'Saved' : 'Save to wishlist'}
            </button>
          </div>

          <div className="detail-block" style={{ marginTop: 36 }}>
            <h2>Ingredients</h2>
            <p className="placeholder">{product.ingredients}</p>
          </div>
          <div className="detail-block">
            <h2>How to use</h2>
            <p className="placeholder">{product.howToUse}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
