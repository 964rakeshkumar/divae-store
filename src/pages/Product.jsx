import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { useStore } from '../context/StoreContext'
import {
  defaultSelection,
  formatPrice,
  getProduct,
  productBrand,
  productCategory,
  productSubcategory,
  relatedProducts,
} from '../data/catalog'
import { productOrderMessage, whatsappConfigured, whatsappUrl } from '../lib/whatsapp'

export default function Product() {
  const { slug } = useParams()
  const product = getProduct(slug)
  const { addToBag, isWishlisted, toggleWishlist } = useStore()
  const [imageIndex, setImageIndex] = useState(0)
  const initial = product ? defaultSelection(product) : { shadeId: '', sizeId: '', colourId: '' }
  const [shadeId, setShadeId] = useState(initial.shadeId)
  const [sizeId, setSizeId] = useState(initial.sizeId)
  const [colourId, setColourId] = useState(initial.colourId)

  const shade = useMemo(
    () => product?.shades.find((entry) => entry.id === shadeId) || product?.shades[0],
    [product, shadeId],
  )
  const colour = useMemo(
    () => product?.colours.find((entry) => entry.id === colourId) || product?.colours[0],
    [product, colourId],
  )
  const related = useMemo(() => (product ? relatedProducts(product) : []), [product])

  if (!product) {
    return (
      <div className="page">
        <div className="wrap empty-state">
          <h1>This piece is not in the collection</h1>
          <p>It may have moved, or the sample catalogue may have changed.</p>
          <Link className="btn btn-ghost" to="/shop">
            Return to shop
          </Link>
        </div>
      </div>
    )
  }

  const brand = productBrand(product)
  const category = productCategory(product)
  const subcategory = productSubcategory(product)

  return (
    <div className="page">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/shop">Shop</Link>
          <span>/</span>
          <Link to={`/shop?category=${category.slug}`}>{category.name}</Link>
          <span>/</span>
          <Link to={`/shop?category=${category.slug}&sub=${subcategory.slug}`}>{subcategory.name}</Link>
        </nav>

        <div className="product-page">
          <div>
            <div className="gallery-main">
              <img
                src={product.images[imageIndex]}
                alt={`${product.name} — placeholder photography`}
              />
            </div>
            <div className="thumbs">
              {product.images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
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
            <p className="eyebrow">
              <Link to={`/shop?brand=${brand.slug}`}>{brand.name}</Link>
              {' · '}
              {subcategory.name}
            </p>
            <h1>{product.name}</h1>
            <p className="price">{formatPrice(product.price)}</p>
            <p className="lede">{product.description}</p>
            <p className={product.inStock ? 'stock-ok' : 'stock-flag'}>
              {product.inStock ? 'In stock' : 'Currently out of stock'}
            </p>

            {product.shades.length > 0 && (
              <>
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
                <p className="shade-name">{shade?.name}</p>
              </>
            )}

            {product.sizes.length > 0 && (
              <>
                <p className="eyebrow">Size</p>
                <div className="filters" role="group" aria-label="Choose a size">
                  {product.sizes.map((entry) => (
                    <button
                      key={entry.id}
                      className="chip"
                      type="button"
                      aria-pressed={sizeId === entry.id}
                      onClick={() => setSizeId(entry.id)}
                    >
                      {entry.name}
                    </button>
                  ))}
                </div>
              </>
            )}

            {product.colours.length > 0 && (
              <>
                <p className="eyebrow">Colour</p>
                <div className="swatches">
                  {product.colours.map((entry) => (
                    <button
                      key={entry.id}
                      className="swatch"
                      type="button"
                      style={{ background: entry.hex }}
                      aria-pressed={colour?.id === entry.id}
                      aria-label={entry.name}
                      onClick={() => setColourId(entry.id)}
                    />
                  ))}
                </div>
                <p className="shade-name">{colour?.name}</p>
              </>
            )}

            <div className="product-actions">
              <button
                className="btn btn-primary"
                type="button"
                disabled={!product.inStock}
                onClick={() =>
                  addToBag({
                    productId: product.id,
                    shadeId: shade?.id || '',
                    sizeId,
                    colourId,
                  })
                }
              >
                {product.inStock ? 'Add to Bag' : 'Out of stock'}
              </button>
              <a
                className={`btn btn-whatsapp ${product.inStock ? '' : 'is-disabled'}`}
                href={
                  product.inStock
                    ? whatsappUrl(
                        productOrderMessage(product, {
                          shadeId: shade?.id || '',
                          sizeId,
                          colourId,
                        }),
                      )
                    : undefined
                }
                target="_blank"
                rel="noreferrer"
                aria-disabled={!product.inStock}
                onClick={(event) => {
                  if (!product.inStock) event.preventDefault()
                }}
              >
                Order on WhatsApp
              </a>
              <button className="btn btn-ghost" type="button" onClick={() => toggleWishlist(product.id)}>
                {isWishlisted(product.id) ? 'Saved' : 'Save to wishlist'}
              </button>
            </div>
            {!whatsappConfigured() && (
              <p className="form-note">
                Add the store WhatsApp number in <code>src/config.js</code> so orders open the right chat.
              </p>
            )}

            {product.details.ingredients && (
              <div className="detail-block" style={{ marginTop: 36 }}>
                <h2>Details</h2>
                <p className="placeholder">{product.details.ingredients}</p>
              </div>
            )}
            {product.details.howToUse && (
              <div className="detail-block">
                <h2>How to use</h2>
                <p className="placeholder">{product.details.howToUse}</p>
              </div>
            )}
          </div>
        </div>

        {related.length > 0 && (
          <section className="related">
            <div className="section-head">
              <div>
                <p className="eyebrow">Keep looking</p>
                <h2>Nearby pieces</h2>
              </div>
            </div>
            <div className="product-grid">
              {related.map((entry) => (
                <ProductCard key={entry.id} product={entry} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
