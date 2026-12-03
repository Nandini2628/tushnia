import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, MapPin, MessageCircle } from 'lucide-react'
import { storeConfig } from '../config/storeConfig'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { formatINR } from '../utils/currency'

function PageShell({ eyebrow, title, children }) {
  return (
    <div className="bg-cream-50 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blush-600">
          {eyebrow}
        </p>
        <h1 className="mt-1 font-serif text-4xl font-bold text-ink-900 sm:text-5xl">
          {title}
        </h1>
        <div className="mt-8 space-y-6 rounded-3xl border border-beige-200 bg-white p-7 text-sm leading-relaxed text-ink-700 shadow-card sm:p-10">
          {children}
        </div>
      </div>
    </div>
  )
}

export function AboutPage() {
  return (
    <PageShell eyebrow="Our Story" title="About TUSHNIA">
      <p className="font-serif text-2xl italic text-blush-600">
        "{storeConfig.tagline}"
      </p>
      <p>
        <strong>TUSHNIA</strong> is a small Indian handmade products boutique
        inspired by <strong>Nandini and Tushar</strong>. Born from a love for
        slow crafting and thoughtful gifting, every creation is shaped by hand
        to bring warmth and lasting smiles.
      </p>
      <p>
        Unlike fresh flowers that fade within days, our pipe cleaner flowers,
        handmade bouquets, and floral arrangements are designed as everlasting
        keepsakes. Alongside blooms, we craft delicate brooches, pastel hair
        accessories, personalized gift hampers, and cozy home decor pieces.
      </p>
      <div className="pt-2">
        <Link
          to="/shop"
          className="inline-block rounded-full bg-ink-900 px-7 py-3 text-xs font-semibold text-white hover:bg-blush-600"
        >
          Explore Handmade Creations
        </Link>
      </div>
    </PageShell>
  )
}

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const url = buildWhatsAppUrl(
      `Hello ${storeConfig.brandName}! Inquiry from ${form.name} (${form.email}):\n${form.message}`
    )
    setSent(true)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <PageShell eyebrow="Get in Touch" title="Contact & Custom Orders">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-3 rounded-2xl bg-blush-50/60 p-5">
          <h2 className="font-serif text-xl font-bold text-ink-900">
            Studio Contact Details
          </h2>
          <p className="flex items-center gap-2 text-xs">
            <MapPin className="h-4 w-4 text-blush-600" />
            {storeConfig.businessLocation}
          </p>
          <p className="flex items-center gap-2 text-xs">
            <Mail className="h-4 w-4 text-blush-600" />
            {storeConfig.businessEmail}
          </p>
          <p className="flex items-center gap-2 text-xs">
            <MessageCircle className="h-4 w-4 text-emerald-600" />
            WhatsApp: {storeConfig.whatsappNumber}
          </p>
          <p className="text-[11px] text-ink-500">
            (Contact details are configurable via environment variables.)
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            required
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-xl border border-beige-200 px-4 py-2.5 text-sm focus:border-blush-400 focus:outline-none"
          />
          <input
            type="email"
            required
            placeholder="Your Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-xl border border-beige-200 px-4 py-2.5 text-sm focus:border-blush-400 focus:outline-none"
          />
          <textarea
            rows={3}
            required
            placeholder="Tell us about your custom bouquet or gift request..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full rounded-xl border border-beige-200 px-4 py-2.5 text-sm focus:border-blush-400 focus:outline-none"
          />
          <button
            type="submit"
            className="w-full rounded-full bg-ink-900 py-3 text-xs font-semibold text-white hover:bg-blush-600"
          >
            Send Inquiry via WhatsApp
          </button>
          {sent && (
            <p className="text-xs text-emerald-700">
              WhatsApp inquiry opened! Thank you for reaching out.
            </p>
          )}
        </form>
      </div>
    </PageShell>
  )
}

export function FaqPage() {
  const faqs = [
    {
      q: 'How long does it take to prepare a handmade order?',
      a: 'Most items take 2–4 days to craft by hand before dispatch. Preparation time is shown on each product page.',
    },
    {
      q: 'Can I customize flower colors or add a gift note?',
      a: 'Yes! Many of our pipe cleaner flowers, bouquets, and gift boxes support custom color themes and gift messages.',
    },
    {
      q: 'What payment methods are accepted?',
      a: 'We currently support Cash on Delivery (COD) and Manual UPI payment verified by our team on WhatsApp.',
    },
    {
      q: 'Do you ship across India?',
      a: `Yes, we ship Pan-India. Orders above ${formatINR(storeConfig.freeShippingThreshold)} qualify for free shipping; otherwise a flat fee of ${formatINR(storeConfig.flatShippingFee)} applies.`,
    },
  ]

  return (
    <PageShell eyebrow="Help Center" title="Frequently Asked Questions">
      <div className="space-y-5">
        {faqs.map((item) => (
          <div key={item.q} className="border-b border-beige-200 pb-4 last:border-0">
            <h2 className="font-serif text-xl font-semibold text-ink-900">
              {item.q}
            </h2>
            <p className="mt-1.5 text-ink-700">{item.a}</p>
          </div>
        ))}
      </div>
    </PageShell>
  )
}

export function ShippingPolicyPage() {
  return (
    <PageShell eyebrow="Policies" title="Shipping Policy">
      <p>
        Every TUSHNIA creation is made to order or finished by hand. Please
        allow <strong>2–4 business days</strong> for handmade preparation
        before dispatch.
      </p>
      <p>
        Estimated delivery across India is <strong>4–7 business days</strong>{' '}
        depending on your PIN code.
      </p>
      <p>
        Shipping is <strong>FREE</strong> on orders above{' '}
        {formatINR(storeConfig.freeShippingThreshold)}, and{' '}
        {formatINR(storeConfig.flatShippingFee)} for orders below that amount.
      </p>
    </PageShell>
  )
}

export function ReturnRefundPolicyPage() {
  return (
    <PageShell eyebrow="Policies" title="Return & Refund Policy">
      <p>
        Because our products are handcrafted and often personalized, we do not
        accept returns for change of mind or custom-made orders.
      </p>
      <p>
        However, if your parcel arrives damaged in transit or you receive an
        incorrect item, please share an unboxing photo/video on WhatsApp within{' '}
        <strong>48 hours of delivery</strong> so we can arrange a replacement or
        refund.
      </p>
    </PageShell>
  )
}

export function PrivacyPolicyPage() {
  return (
    <PageShell eyebrow="Policies" title="Privacy Policy">
      <p>
        TUSHNIA respects your privacy. Customer name, mobile number, and
        delivery address entered during WhatsApp checkout are used solely to
        prepare and deliver your order.
      </p>
      <p>
        In storefront mode, your shopping bag, wishlist, and order drafts are
        stored locally in your browser. We never sell or share customer data
        with third-party marketers.
      </p>
    </PageShell>
  )
}

export function TermsPage() {
  return (
    <PageShell eyebrow="Policies" title="Terms & Conditions">
      <p>
        All prices are listed in Indian Rupees (INR ₹). Minor variations in
        color, petal shape, or wrapping are natural hallmarks of genuine
        handmade craftsmanship.
      </p>
      <p>
        Manual UPI orders are confirmed only after payment verification.
        TUSHNIA reserves the right to cancel orders in case of unserviceable PIN
        codes or unverified payment references.
      </p>
    </PageShell>
  )
}
