export const brand = {
  name: 'Divaé',
  domain: 'divaé.store',
  tagline: 'Beauty, in your own light',
}

export const contact = {
  email: '[Contact email]',
  instagramHandle: '[Instagram handle]',
  instagramUrl: '[Instagram URL]',
  whatsappNumber: '[WhatsApp number]',
  whatsappUrl: '[WhatsApp link]',
}

export const categories = ['Lips', 'Face', 'Eyes', 'Skin']

const photo = (name) => `/images/${name}.jpg`

export const products = [
  {
    id: 'lip-colour',
    slug: 'lip-colour',
    name: '[Lip Colour]',
    category: 'Lips',
    bestseller: true,
    price: '[Price]',
    short: 'A lip colour for everyday wear.',
    description:
      '[Product description — to be added]. A place for the shade story, texture and finish once the formula is confirmed.',
    ingredients: '[Full ingredient list — to be added]',
    howToUse: '[How to use — to be added]',
    shades: [
      { id: 'shade-01', name: '[Shade 01]', hex: '#C98486' },
      { id: 'shade-02', name: '[Shade 02]', hex: '#8C3F48' },
      { id: 'shade-03', name: '[Shade 03]', hex: '#E8B4B0' },
    ],
    images: [photo('hero'), photo('portrait')],
  },
  {
    id: 'lip-balm',
    slug: 'lip-balm',
    name: '[Lip Balm]',
    category: 'Lips',
    bestseller: false,
    price: '[Price]',
    short: 'A quiet balm for daily care.',
    description:
      '[Product description — to be added]. Details on texture and finish will appear here.',
    ingredients: '[Full ingredient list — to be added]',
    howToUse: '[How to use — to be added]',
    shades: [{ id: 'shade-01', name: '[Shade 01]', hex: '#F0D2C8' }],
    images: [photo('cream'), photo('oil')],
  },
  {
    id: 'face-tint',
    slug: 'face-tint',
    name: '[Face Tint]',
    category: 'Face',
    bestseller: true,
    price: '[Price]',
    short: 'A light veil of colour for the face.',
    description:
      '[Product description — to be added]. Coverage, finish and wear notes will be listed here.',
    ingredients: '[Full ingredient list — to be added]',
    howToUse: '[How to use — to be added]',
    shades: [
      { id: 'shade-01', name: '[Shade 01]', hex: '#E8C4B0' },
      { id: 'shade-02', name: '[Shade 02]', hex: '#C9957A' },
      { id: 'shade-03', name: '[Shade 03]', hex: '#8D5A45' },
    ],
    images: [photo('face'), photo('hero')],
  },
  {
    id: 'complexion-powder',
    slug: 'complexion-powder',
    name: '[Complexion Powder]',
    category: 'Face',
    bestseller: false,
    price: '[Price]',
    short: 'A finishing powder for a soft look.',
    description:
      '[Product description — to be added]. Shade range and finish will be confirmed here.',
    ingredients: '[Full ingredient list — to be added]',
    howToUse: '[How to use — to be added]',
    shades: [
      { id: 'shade-01', name: '[Shade 01]', hex: '#F3E0D4' },
      { id: 'shade-02', name: '[Shade 02]', hex: '#D4B09A' },
    ],
    images: [photo('powder'), photo('brushes')],
  },
  {
    id: 'eye-colour',
    slug: 'eye-colour',
    name: '[Eye Colour]',
    category: 'Eyes',
    bestseller: true,
    price: '[Price]',
    short: 'Soft colour for the eyes.',
    description:
      '[Product description — to be added]. Palette notes and finish will be added here.',
    ingredients: '[Full ingredient list — to be added]',
    howToUse: '[How to use — to be added]',
    shades: [
      { id: 'shade-01', name: '[Shade 01]', hex: '#C9A8A0' },
      { id: 'shade-02', name: '[Shade 02]', hex: '#6B3A42' },
      { id: 'shade-03', name: '[Shade 03]', hex: '#C9B48A' },
    ],
    images: [photo('palette'), photo('face')],
  },
  {
    id: 'eye-liner',
    slug: 'eye-liner',
    name: '[Eye Liner]',
    category: 'Eyes',
    bestseller: false,
    price: '[Price]',
    short: 'A liner for a precise, gentle line.',
    description:
      '[Product description — to be added]. Formula and wear details will appear here.',
    ingredients: '[Full ingredient list — to be added]',
    howToUse: '[How to use — to be added]',
    shades: [
      { id: 'shade-01', name: '[Shade 01]', hex: '#3A2426' },
      { id: 'shade-02', name: '[Shade 02]', hex: '#5C2E32' },
    ],
    images: [photo('liner'), photo('hero')],
  },
  {
    id: 'skin-cream',
    slug: 'skin-cream',
    name: '[Skin Cream]',
    category: 'Skin',
    bestseller: true,
    price: '[Price]',
    short: 'A cream for a simple daily ritual.',
    description:
      '[Product description — to be added]. Texture and how it sits on the skin will be described here.',
    ingredients: '[Full ingredient list — to be added]',
    howToUse: '[How to use — to be added]',
    shades: [{ id: 'one', name: '[One formula]', hex: '#F6E8DF' }],
    images: [photo('cream'), photo('spa')],
  },
  {
    id: 'skin-oil',
    slug: 'skin-oil',
    name: '[Skin Oil]',
    category: 'Skin',
    bestseller: false,
    price: '[Price]',
    short: 'A light oil for evening care.',
    description:
      '[Product description — to be added]. Scent and texture notes will be added here.',
    ingredients: '[Full ingredient list — to be added]',
    howToUse: '[How to use — to be added]',
    shades: [{ id: 'one', name: '[One formula]', hex: '#E8D3B0' }],
    images: [photo('oil'), photo('spa')],
  },
]

export const heroImage = photo('hero')
export const storyImage = photo('portrait')
export const ritualImage = photo('cream')

export function getProduct(slug) {
  return products.find((product) => product.slug === slug)
}

export function searchProducts(query) {
  const needle = query.trim().toLowerCase()
  if (!needle) return []
  return products.filter((product) =>
    [product.name, product.category, product.short, product.description]
      .join(' ')
      .toLowerCase()
      .includes(needle),
  )
}
