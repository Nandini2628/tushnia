import { Link } from 'react-router-dom'
import { Heart, Mail, MapPin, MessageCircle } from 'lucide-react'
import { storeConfig, isPlaceholderWhatsApp } from '../config/storeConfig'
import { buildWhatsAppUrl } from '../utils/whatsapp'

export default function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${storeConfig.brandName}! I would like to inquire about a handmade creation.`
  )

  return (
    <footer className="border-t border-beige-200 bg-beige-100/70 text-ink-700">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              to="/"
              className="font-serif text-2xl font-bold tracking-[0.14em] text-ink-900"
            >
              {storeConfig.brandName}
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-ink-500">
              {storeConfig.tagline} Inspired by Nandini and Tushar, crafting
              everlasting handmade flowers, brooches, and thoughtful gifts in
              India.
            </p>
            <div className="mt-5 space-y-2 text-xs text-ink-500">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-blush-500" />
                {storeConfig.businessLocation}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-blush-500" />
                {storeConfig.businessEmail}
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-medium text-blush-600 hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp Inquiry{' '}
                {isPlaceholderWhatsApp()
                  ? '(Configurable Placeholder)'
                  : `(+${storeConfig.whatsappNumber})`}
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold text-ink-900">
              Collections
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/shop" className="hover:text-blush-600">
                  Shop All Creations
                </Link>
              </li>
              <li>
                <Link
                  to="/collections/pipe-cleaner-flowers"
                  className="hover:text-blush-600"
                >
                  Pipe Cleaner Flowers
                </Link>
              </li>
              <li>
                <Link
                  to="/collections/flower-bouquets"
                  className="hover:text-blush-600"
                >
                  Handmade Flower Bouquets
                </Link>
              </li>
              <li>
                <Link to="/collections/brooches" className="hover:text-blush-600">
                  Handmade Brooches
                </Link>
              </li>
              <li>
                <Link
                  to="/collections/handmade-gifts"
                  className="hover:text-blush-600"
                >
                  Personalized & Handmade Gifts
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold text-ink-900">
              Customer Care
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/about" className="hover:text-blush-600">
                  About TUSHNIA
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blush-600">
                  Contact & Custom Orders
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-blush-600">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-blush-600">
                  My Orders
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-blush-600">
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold text-ink-900">
              Policies
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/shipping-policy" className="hover:text-blush-600">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/return-refund-policy"
                  className="hover:text-blush-600"
                >
                  Return & Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-blush-600">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-and-conditions"
                  className="hover:text-blush-600"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-beige-200 pt-6 text-xs text-ink-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {storeConfig.brandName}. All rights
            reserved.
          </p>
          <p className="inline-flex items-center gap-1">
            Crafted with <Heart className="h-3.5 w-3.5 fill-blush-400 text-blush-400" />{' '}
            for handmade lovers across India
          </p>
        </div>
      </div>
    </footer>
  )
}
