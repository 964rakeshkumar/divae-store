import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getProduct } from '../data/site'

const StoreContext = createContext(null)

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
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

  function addToBag({ productId, shadeId, quantity = 1 }) {
    setBag((current) => {
      const match = current.find(
        (item) => item.productId === productId && item.shadeId === shadeId,
      )
      if (match) {
        return current.map((item) =>
          item.productId === productId && item.shadeId === shadeId
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        )
      }
      return [...current, { productId, shadeId, quantity }]
    })
    setBagOpen(true)
  }

  function updateQuantity(productId, shadeId, quantity) {
    setBag((current) =>
      current
        .map((item) =>
          item.productId === productId && item.shadeId === shadeId
            ? { ...item, quantity }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  function removeFromBag(productId, shadeId) {
    setBag((current) =>
      current.filter(
        (item) => !(item.productId === productId && item.shadeId === shadeId),
      ),
    )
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
          const product = getProduct(item.productId)
          if (!product) return null
          const shade =
            product.shades.find((entry) => entry.id === item.shadeId) ||
            product.shades[0]
          return { ...item, product, shade }
        })
        .filter(Boolean),
    [bag],
  )

  const value = {
    bag,
    bagItems,
    bagCount,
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
