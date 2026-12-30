import { whatsappNumber } from '../config'
import { formatPrice, productBrand, variantLabel } from '../data/catalog'

function destination() {
  return whatsappNumber ? `https://wa.me/${whatsappNumber}` : 'https://wa.me/'
}

export function whatsappConfigured() {
  return Boolean(whatsappNumber)
}

export function productOrderMessage(product, selection = {}) {
  const brand = productBrand(product)
  const variant = variantLabel(product, selection)
  return [
    'Hello Divaé, I would like to order:',
    `${brand?.name} — ${product.name}`,
    variant ? `Option: ${variant}` : null,
    `Price: ${formatPrice(product.price)}`,
  ]
    .filter(Boolean)
    .join('\n')
}

export function bagOrderMessage(items) {
  const lines = items.map((item) => {
    const brand = productBrand(item.product)
    const variant = item.variant ? ` (${item.variant})` : ''
    return `• ${brand?.name} — ${item.product.name}${variant} × ${item.quantity} — ${formatPrice(item.product.price)}`
  })
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  return ['Hello Divaé, I would like to order:', ...lines, `Total: ${formatPrice(total)}`].join('\n')
}

export function whatsappUrl(message) {
  return `${destination()}?text=${encodeURIComponent(message)}`
}
