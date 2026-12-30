import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { defaultSelection, getProductById, variantLabel } from '../data/catalog'

const StoreContext = createContext(null)

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function lineKey(item) {
  return [item.productId, item.shadeId || '', item.sizeId || '', item.colourId || ''].join('::')
}

export function StoreProvider({ children }) {
  const [bag, setBag] = useState(() => readStorage('divae-bag', []))
  const [wishlist, setWishlist] = useState(() => readStorage('divae-wishlist', []))
  const [bagOpen, setBagOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem('divae-bag', JSON.stringify(bag))
  }, [bag])

  useEffect(() => {
    localStorage.setItem('divae-wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0)

  function addToBag({ productId, shadeId = '', sizeId = '', colourId = '', quantity = 1 }) {
    const next = { productId, shadeId, sizeId, colourId, quantity }
    setBag((current) => {
      const match = current.find((item) => lineKey(item) === lineKey(next))
      if (match) {
        return current.map((item) =>
          lineKey(item) === lineKey(next) ? { ...item, quantity: item.quantity + quantity } : item,
        )
      }
      return [...current, next]
    })
    setBagOpen(true)
  }

  function updateQuantity(item, quantity) {
    setBag((current) =>
      current
        .map((entry) => (lineKey(entry) === lineKey(item) ? { ...entry, quantity } : entry))
        .filter((entry) => entry.quantity > 0),
    )
  }

  function removeFromBag(item) {
    setBag((current) => current.filter((entry) => lineKey(entry) !== lineKey(item)))
  }

  function toggleWishlist(productId) {
    setWishlist((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    )
  }

  const bagItems = useMemo(
    () =>
      bag
        .map((item) => {
          const product = getProductById(item.productId)
          if (!product) return null
          const selection = {
            shadeId: item.shadeId || defaultSelection(product).shadeId,
            sizeId: item.sizeId || defaultSelection(product).sizeId,
            colourId: item.colourId || defaultSelection(product).colourId,
          }
          return {
            ...item,
            ...selection,
            product,
            variant: variantLabel(product, selection),
          }
        })
        .filter(Boolean),
    [bag],
  )

  const bagTotal = bagItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  const value = {
    bag,
    bagItems,
    bagCount,
    bagTotal,
    wishlist,
    bagOpen,
    searchOpen,
    menuOpen,
    setBagOpen,
    setSearchOpen,
    setMenuOpen,
    addToBag,
    updateQuantity,
    removeFromBag,
    toggleWishlist,
    isWishlisted: (productId) => wishlist.includes(productId),
    clearBag: () => setBag([]),
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error('useStore must be used within StoreProvider')
  }
  return context
}
