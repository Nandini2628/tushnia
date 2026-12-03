import { storeConfig, isPlaceholderWhatsApp } from '../config/storeConfig'
import { formatINR, getEffectivePrice } from './currency'

export function buildWhatsAppUrl(message) {
  const cleanNumber = (storeConfig.whatsappNumber || '').replace(/\D/g, '')
  const encoded = encodeURIComponent(message)
  if (isPlaceholderWhatsApp()) {
    return `https://wa.me/?text=${encoded}`
  }
  return `https://wa.me/${cleanNumber}?text=${encoded}`
}

export function formatOrderWhatsAppMessage({
  items,
  subtotal,
  shipping,
  discount,
  couponCode,
  total,
  customer,
  paymentMethod,
  upiReference,
}) {
  const lines = [
    `Hello *${storeConfig.brandName}*! I would like to place a handmade order:`,
    '',
    '*Order Items:*',
    ...items.map((item, idx) => {
      const unitPrice = getEffectivePrice(item.product)
      const opts = [
        item.selectedColor && `Color: ${item.selectedColor}`,
        item.selectedSize && `Size: ${item.selectedSize}`,
        item.customNote && `Note: ${item.customNote}`,
      ]
        .filter(Boolean)
        .join(' | ')
      return `${idx + 1}. ${item.product.name} (SKU: ${item.product.sku}) x ${item.quantity} = ${formatINR(unitPrice * item.quantity)}${opts ? `\n   _${opts}_` : ''}`
    }),
    '',
    `Subtotal: ${formatINR(subtotal)}`,
    discount > 0 ? `Coupon (${couponCode}): -${formatINR(discount)}` : null,
    `Shipping: ${shipping === 0 ? 'FREE' : formatINR(shipping)}`,
    `*Total Payable: ${formatINR(total)}*`,
    '',
    `*Payment Method:* ${paymentMethod === 'UPI' ? `Manual UPI (UPI ID: ${storeConfig.upiId})` : 'Cash on Delivery (COD)'}`,
    paymentMethod === 'UPI' && upiReference
      ? `UPI Reference / UTR: ${upiReference}`
      : null,
    '',
    '*Delivery Details:*',
    `Name: ${customer.fullName}`,
    `Phone: ${customer.phone}`,
    `Address: ${customer.addressLine1}${customer.addressLine2 ? ', ' + customer.addressLine2 : ''}`,
    `${customer.city}, ${customer.state} - ${customer.pincode}`,
    customer.orderNotes ? `Order Notes: ${customer.orderNotes}` : null,
  ]

  return lines.filter((l) => l !== null).join('\n')
}
