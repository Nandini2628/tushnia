export const storeConfig = {
  brandName: import.meta.env.VITE_BRAND_NAME || 'TUSHNIA',
  tagline:
    import.meta.env.VITE_TAGLINE ||
    'Handmade With Love, Made to Make You Smile.',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '91XXXXXXXXXX',
  businessEmail: import.meta.env.VITE_BUSINESS_EMAIL || 'hello@tushnia.example',
  businessLocation: import.meta.env.VITE_BUSINESS_CITY || 'India',
  instagramHandle: import.meta.env.VITE_INSTAGRAM_HANDLE || '@tushnia.handmade',
  upiId: import.meta.env.VITE_UPI_ID || 'tushnia@upi',
  freeShippingThreshold: Number(
    import.meta.env.VITE_FREE_SHIPPING_THRESHOLD || 999
  ),
  flatShippingFee: Number(import.meta.env.VITE_FLAT_SHIPPING_FEE || 79),
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
}

export function isPlaceholderWhatsApp(num = storeConfig.whatsappNumber) {
  return !num || num.includes('X') || num.replace(/\D/g, '').length < 10
}
