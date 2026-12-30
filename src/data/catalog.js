import { currency } from '../config'
import { brands } from './brands'
import { categories } from './categories'
import { products } from './products'

export { brands, categories, products }

export const priceRanges = [
  { id: 'under-1000', label: 'Under ₹1,000', min: 0, max: 999 },
  { id: '1000-2499', label: '₹1,000 – ₹2,499', min: 1000, max: 2499 },
  { id: '2500-4999', label: '₹2,500 – ₹4,999', min: 2500, max: 4999 },
  { id: '5000-plus', label: '₹5,000 and above', min: 5000, max: Infinity },
]

export const sortOptions = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'name-asc', label: 'Name: A to Z' },
]

export const heroImage = '/images/hero.jpg'
export const storyImage = '/images/portrait.jpg'
export const ritualImage = '/images/cream.jpg'

export function formatPrice(amount) {
  return new Intl.NumberFormat(currency.locale, {
    style: 'currency',
    currency: currency.code,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getCategory(slug) {
  return categories.find((category) => category.slug === slug || category.id === slug)
}

export function getSubcategory(categorySlug, subcategorySlug) {
  const category = getCategory(categorySlug)
  return category?.subcategories.find(
    (entry) => entry.slug === subcategorySlug || entry.id === subcategorySlug,
  )
}

export function getBrand(idOrSlug) {
  return brands.find((brand) => brand.id === idOrSlug || brand.slug === idOrSlug)
}

export function getProduct(slug) {
  return products.find((product) => product.slug === slug || product.id === slug)
}

export function getProductById(id) {
  return products.find((product) => product.id === id)
}

export function brandsForCategory(categoryId) {
  if (!categoryId) return brands
  return brands.filter((brand) => brand.categoryIds.includes(categoryId))
}

export function featuredBrands(categoryId) {
  const category = getCategory(categoryId)
  if (!category) return brands.filter((brand) => brand.featured)
  return category.featuredBrandIds.map((id) => getBrand(id)).filter(Boolean)
}

export function brandsByLetter() {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
  return letters.map((letter) => ({
    letter,
    brands: brands
      .filter((brand) => brand.letter === letter)
      .sort((a, b) => a.name.localeCompare(b.name)),
  }))
}

export function productBrand(product) {
  return getBrand(product.brandId)
}

export function productCategory(product) {
  return getCategory(product.categoryId)
}

export function productSubcategory(product) {
  return getSubcategory(product.categoryId, product.subcategoryId)
}

export function uniqueValues(list, pick) {
  const map = new Map()
  list.forEach((item) => {
    pick(item).forEach((entry) => {
      if (entry && !map.has(entry.id)) map.set(entry.id, entry)
    })
  })
  return [...map.values()]
}

export function parseShopParams(params) {
  return {
    category: params.get('category') || '',
    sub: params.get('sub') || '',
    brand: params.get('brand') || '',
    price: params.get('price') || '',
    size: params.get('size') || '',
    shade: params.get('shade') || '',
    colour: params.get('colour') || '',
    availability: params.get('availability') || '',
    sort: params.get('sort') || 'featured',
    q: params.get('q') || '',
  }
}

export function shopSearchParams(filters) {
  const next = new URLSearchParams()
  Object.entries(filters).forEach(([key, value]) => {
    if (!value) return
    if (key === 'sort' && value === 'featured') return
    next.set(key, value)
  })
  return next
}

function matchesQuery(product, query) {
  if (!query) return true
  const brand = productBrand(product)
  const category = productCategory(product)
  const subcategory = productSubcategory(product)
  const haystack = [
    product.name,
    product.short,
    product.description,
    brand?.name,
    category?.name,
    subcategory?.name,
    ...product.shades.map((entry) => entry.name),
    ...product.colours.map((entry) => entry.name),
  ]
    .join(' ')
    .toLowerCase()
  return haystack.includes(query.trim().toLowerCase())
}

export function filterProducts(filters) {
  const range = priceRanges.find((entry) => entry.id === filters.price)
  let list = products.filter((product) => {
    if (filters.category && product.categoryId !== filters.category) return false
    if (filters.sub && product.subcategoryId !== filters.sub) return false
    if (filters.brand && product.brandId !== filters.brand) return false
    if (filters.availability === 'in-stock' && !product.inStock) return false
    if (filters.availability === 'out-of-stock' && product.inStock) return false
    if (range && (product.price < range.min || product.price > range.max)) return false
    if (filters.size && !product.sizes.some((entry) => entry.id === filters.size)) return false
    if (filters.shade && !product.shades.some((entry) => entry.id === filters.shade)) return false
    if (filters.colour && !product.colours.some((entry) => entry.id === filters.colour)) return false
    return matchesQuery(product, filters.q)
  })

  if (filters.sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
  else if (filters.sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
  else if (filters.sort === 'name-asc') list = [...list].sort((a, b) => a.name.localeCompare(b.name))
  else list = [...list].sort((a, b) => Number(b.bestseller) - Number(a.bestseller))

  return list
}

export function searchProducts(query) {
  if (!query.trim()) return []
  return filterProducts({ q: query, sort: 'name-asc' }).slice(0, 8)
}

export function relatedProducts(product, limit = 4) {
  return products
    .filter(
      (entry) =>
        entry.id !== product.id &&
        (entry.subcategoryId === product.subcategoryId || entry.brandId === product.brandId),
    )
    .slice(0, limit)
}

export function variantLabel(product, selection = {}) {
  const shade = product.shades.find((entry) => entry.id === selection.shadeId)
  const size = product.sizes.find((entry) => entry.id === selection.sizeId)
  const colour = product.colours.find((entry) => entry.id === selection.colourId)
  return [shade?.name, size?.name, colour?.name].filter(Boolean).join(' · ')
}

export function defaultSelection(product) {
  return {
    shadeId: product.shades[0]?.id || '',
    sizeId: product.sizes[0]?.id || '',
    colourId: product.colours[0]?.id || '',
  }
}
