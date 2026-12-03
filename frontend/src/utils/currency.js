export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getEffectivePrice(product) {
  if (product.discountPrice && product.discountPrice < product.price) {
    return product.discountPrice
  }
  return product.price
}

export function getDiscountPercent(product) {
  if (!product.discountPrice || product.discountPrice >= product.price) return 0
  return Math.round(((product.price - product.discountPrice) / product.price) * 100)
}
