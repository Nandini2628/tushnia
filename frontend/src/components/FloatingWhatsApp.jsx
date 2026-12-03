import { MessageCircle } from 'lucide-react'
import { storeConfig } from '../config/storeConfig'
import { buildWhatsAppUrl } from '../utils/whatsapp'

export default function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    `Hello ${storeConfig.brandName}! I have a question about a handmade product.`
  )

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full border border-beige-200 bg-white px-4 py-2.5 text-xs font-semibold text-ink-900 shadow-soft transition hover:-translate-y-0.5 hover:border-blush-300 hover:bg-blush-50"
    >
      <MessageCircle className="h-4 w-4 text-emerald-600" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  )
}
