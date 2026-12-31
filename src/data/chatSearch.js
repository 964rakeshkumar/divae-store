import { brands } from './brands.js'
import { categories } from './categories.js'
import { products } from './products.js'

const STOP_WORDS = new Set([
  'a',
  'an',
  'and',
  'any',
  'are',
  'do',
  'for',
  'have',
  'i',
  'in',
  'is',
  'me',
  'of',
  'on',
  'or',
  'please',
  'show',
  'the',
  'to',
  'with',
  'you',
])

const CATEGORY_WORDS = {
  cosmetics: ['cosmetic', 'cosmetics', 'makeup', 'make-up', 'beauty'],
  clothing: ['clothing', 'clothes', 'wear', 'outfit', 'apparel'],
  footwear: ['footwear', 'shoe', 'shoes', 'foot'],
  accessories: ['accessory', 'accessories'],
}

const SUBCATEGORY_WORDS = {
  face: ['face', 'foundation', 'tint', 'powder', 'complexion'],
  eyes: ['eye', 'eyes', 'liner', 'lid', 'lids'],
  lips: ['lip', 'lips', 'lipstick', 'balm'],
  skincare: ['skincare', 'skin-care', 'cream', 'moisturiser', 'moisturizer', 'serum', 'oil'],
  haircare: ['haircare', 'hair-care', 'hair oil'],
  fragrance: ['fragrance', 'perfume', 'mist', 'scent'],
  'ethnic-wear': ['ethnic', 'kurta', 'anarkali'],
  'western-wear': ['western', 'shirt', 'jacket'],
  dresses: ['dress', 'dresses'],
  tops: ['top', 'tops'],
  bottoms: ['bottom', 'bottoms', 'trouser', 'trousers', 'pant', 'pants'],
  loungewear: ['lounge', 'loungewear'],
  heels: ['heel', 'heels', 'court'],
  flats: ['flat', 'flats', 'ballet'],
  sandals: ['sandal', 'sandals'],
  sneakers: ['sneaker', 'sneakers'],
  boots: ['boot', 'boots'],
  bags: ['bag', 'bags', 'tote'],
  jewellery: ['jewellery', 'jewelry', 'hoop', 'hoops'],
  watches: ['watch', 'watches'],
  sunglasses: ['sunglass', 'sunglasses', 'sunnies'],
  'hair-accessories': ['barrette', 'hair clip', 'hair accessory'],
}

function normalize(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/₹/g, ' ')
    .replace(/,/g, '')
    .replace(/[^a-z0-9.\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function tokens(query) {
  return normalize(query)
    .split(' ')
    .filter((token) => token && !STOP_WORDS.has(token))
}

function includesPhrase(query, phrase) {
  return normalize(query).includes(normalize(phrase))
}

function brandByQuery(query) {
  return brands.find(
    (brand) => includesPhrase(query, brand.name) || includesPhrase(query, brand.slug.replace(/-/g, ' ')),
  )
}

function categoryByQuery(query) {
  const text = normalize(query)
  return categories.find((category) =>
    CATEGORY_WORDS[category.id]?.some((word) => text.includes(word)),
  )
}

function subcategoryByQuery(query) {
  const text = normalize(query)
  for (const category of categories) {
    for (const subcategory of category.subcategories) {
      const words = SUBCATEGORY_WORDS[subcategory.id] || [subcategory.name]
      if (words.some((word) => text.includes(normalize(word))) || text.includes(normalize(subcategory.name))) {
        return { category, subcategory }
      }
    }
  }
  return null
}

function parsePrice(query) {
  const text = normalize(query)
  const under = text.match(/(?:under|below|less than|upto|up to)\s*(\d+(?:\.\d+)?)/)
  if (under) return { max: Number(under[1]) }
  const over = text.match(/(?:over|above|more than)\s*(\d+(?:\.\d+)?)/)
  if (over) return { min: Number(over[1]) }
  const between = text.match(/(\d+(?:\.\d+)?)\s*(?:-|to)\s*(\d+(?:\.\d+)?)/)
  if (between) return { min: Number(between[1]), max: Number(between[2]) }
  const budget = text.match(/\b(\d{3,5})\b/)
  if (budget && /(budget|price|rupee|inr|rs)/.test(text)) return { max: Number(budget[1]) }
  return {}
}

function parseSize(query) {
  const text = normalize(query)
  const clothing = text.match(/\b(xs|s|m|l|xl|small|medium|large)\b/)
  if (clothing) {
    const map = { small: 's', medium: 'm', large: 'l' }
    return map[clothing[1]] || clothing[1]
  }
  const shoe = text.match(/\bsize\s*(3[6-9]|4[01])\b/) || text.match(/\b(3[6-9]|4[01])\b/)
  return shoe ? shoe[1] : ''
}

function parseAvailability(query) {
  const text = normalize(query)
  if (/(out of stock|sold out|unavailable)/.test(text)) return 'out-of-stock'
  if (/(in stock|available|availability)/.test(text)) return 'in-stock'
  return ''
}

function shadeOrColour(product, query) {
  const text = normalize(query)
  const shade = product.shades.find((entry) => text.includes(normalize(entry.name)) || text.includes(entry.id))
  const colour = product.colours.find((entry) => text.includes(normalize(entry.name)) || text.includes(entry.id))
  return { shade, colour }
}

function haystack(product) {
  const brand = brands.find((entry) => entry.id === product.brandId)
  const category = categories.find((entry) => entry.id === product.categoryId)
  const subcategory = category?.subcategories.find((entry) => entry.id === product.subcategoryId)
  return normalize(
    [
      product.name,
      product.short,
      product.description,
      brand?.name,
      category?.name,
      subcategory?.name,
      ...product.shades.map((entry) => entry.name),
      ...product.sizes.map((entry) => entry.name),
      ...product.colours.map((entry) => entry.name),
    ].join(' '),
  )
}

export function parseChatQuery(query) {
  const subcategoryHit = subcategoryByQuery(query)
  return {
    text: normalize(query),
    tokens: tokens(query),
    brand: brandByQuery(query) || null,
    category: subcategoryHit?.category || categoryByQuery(query) || null,
    subcategory: subcategoryHit?.subcategory || null,
    price: parsePrice(query),
    size: parseSize(query),
    availability: parseAvailability(query),
  }
}

function matchesFilters(product, parsed, query) {
  if (parsed.brand && product.brandId !== parsed.brand.id) return false
  if (parsed.category && product.categoryId !== parsed.category.id) return false
  if (parsed.subcategory && product.subcategoryId !== parsed.subcategory.id) return false
  if (parsed.price.min != null && product.price < parsed.price.min) return false
  if (parsed.price.max != null && product.price > parsed.price.max) return false
  if (parsed.size && product.sizes.length && !product.sizes.some((entry) => entry.id === parsed.size)) {
    return false
  }
  if (parsed.availability === 'in-stock' && !product.inStock) return false
  if (parsed.availability === 'out-of-stock' && product.inStock) return false

  const { shade, colour } = shadeOrColour(product, query)
  const askedShadeOrColour = [...product.shades, ...product.colours].length
    ? /\b(shade|colour|color)\b/.test(normalize(query)) || Boolean(shade || colour)
    : false
  if (askedShadeOrColour && (product.shades.length || product.colours.length) && !shade && !colour) {
    const mentioned = products.some((entry) => {
      const hit = shadeOrColour(entry, query)
      return hit.shade || hit.colour
    })
    if (mentioned && !shade && !colour) return false
  }

  return true
}

function scoreProduct(product, parsed) {
  const text = haystack(product)
  let score = 0
  parsed.tokens.forEach((token) => {
    if (text.includes(token)) score += 3
  })
  if (parsed.brand && product.brandId === parsed.brand.id) score += 6
  if (parsed.category && product.categoryId === parsed.category.id) score += 4
  if (parsed.subcategory && product.subcategoryId === parsed.subcategory.id) score += 5
  return score
}

function compactProduct(product) {
  const brand = brands.find((entry) => entry.id === product.brandId)
  const category = categories.find((entry) => entry.id === product.categoryId)
  const subcategory = category?.subcategories.find((entry) => entry.id === product.subcategoryId)
  return {
    id: product.id,
    name: product.name,
    brand: brand?.name || '',
    category: category?.name || '',
    subcategory: subcategory?.name || '',
    price: product.price,
    inStock: product.inStock,
    shades: product.shades.map((entry) => entry.name),
    sizes: product.sizes.map((entry) => entry.name),
    colours: product.colours.map((entry) => entry.name),
    short: product.short,
  }
}

function closeAvailable(parsed, limit) {
  return products
    .filter((product) => product.inStock)
    .map((product) => ({ product, score: scoreProduct(product, parsed) }))
    .sort((a, b) => b.score - a.score || Number(b.product.bestseller) - Number(a.product.bestseller))
    .slice(0, limit)
    .map((entry) => entry.product)
}

export function searchCatalogForChat(query, limit = 8) {
  const parsed = parseChatQuery(query)
  const structured =
    parsed.brand ||
    parsed.category ||
    parsed.subcategory ||
    parsed.size ||
    parsed.availability ||
    parsed.price.min != null ||
    parsed.price.max != null

  const matched = products
    .filter((product) => matchesFilters(product, parsed, query))
    .map((product) => ({ product, score: scoreProduct(product, parsed) }))
    .filter((entry) => structured || entry.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        Number(b.product.bestseller) - Number(a.product.bestseller) ||
        a.product.price - b.product.price,
    )
    .slice(0, limit)
    .map((entry) => entry.product)

  if (matched.length) {
    return {
      matched: true,
      products: matched.map(compactProduct),
      close: [],
    }
  }

  return {
    matched: false,
    products: [],
    close: closeAvailable(parsed, Math.min(4, limit)).map(compactProduct),
  }
}

export function isMedicalQuestion(query) {
  return /\b(acne|eczema|rash|infection|diagnos|prescri|dermatolog|cure|treat(ment|ing)?|medicine|medical|disease|allergy treatment)\b/i.test(
    query,
  )
}

