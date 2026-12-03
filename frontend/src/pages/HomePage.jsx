import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Gift,
  HeartHandshake,
  Instagram,
  MailCheck,
  PackageCheck,
  Sparkles,
  Tag,
} from 'lucide-react'
import { categories, products } from '../data/products'
import { storeConfig } from '../config/storeConfig'
import { formatINR } from '../utils/currency'
import ProductCard from '../components/ProductCard'
import ProductArtwork from '../components/ProductArtwork'

export default function HomePage() {
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4)
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4)
  const featured = products.filter((p) => p.isFeatured).slice(0, 4)

  const handleNewsletter = (e) => {
    e.preventDefault()
    if (!newsletterEmail.trim()) return
    setSubscribed(true)
    setNewsletterEmail('')
  }

  return (
    <div className="bg-cream-50">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blush-50 via-cream-50 to-lavender-50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20 lg:px-8">
          <div className="animate-fade-up space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-blush-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-blush-600">
              <Sparkles className="h-3.5 w-3.5" />
              {storeConfig.brandName} • HANDMADE IN INDIA
            </span>
            <h1 className="font-serif text-4xl font-bold leading-[1.1] text-ink-900 sm:text-5xl lg:text-6xl">
              Little Things.{' '}
              <span className="italic text-blush-600">Beautiful Feelings.</span>
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-ink-700 sm:text-lg">
              Discover handmade flowers, thoughtful gifts and beautiful creations
              made with love.
            </p>
            <p className="text-xs font-medium tracking-wide text-ink-500">
              "{storeConfig.tagline}"
            </p>
            <div className="flex flex-wrap gap-3.5 pt-1">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:bg-blush-600"
              >
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#collections"
                className="inline-flex items-center gap-2 rounded-full border border-beige-300 bg-white px-7 py-3.5 text-sm font-semibold text-ink-900 transition hover:border-blush-300 hover:bg-blush-50"
              >
                Explore Collections
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-beige-200 bg-white p-3 shadow-soft">
              <ProductArtwork
                image={{ motif: 'bouquet', palette: 'blush' }}
                alt="Handmade Flower Bouquet"
                className="rounded-2xl"
              />
            </div>
            <div className="mt-8 aspect-[4/5] overflow-hidden rounded-3xl border border-beige-200 bg-white p-3 shadow-soft">
              <ProductArtwork
                image={{ motif: 'tulip', palette: 'lavender' }}
                alt="Pipe Cleaner Flowers"
                className="rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section id="collections" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blush-600">
              Curated Categories
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-ink-900 sm:text-4xl">
              Shop by Category
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blush-600 hover:underline"
          >
            View all creations <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/collections/${cat.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-beige-200 bg-white p-5 transition-all hover:-translate-y-1 hover:border-blush-300 hover:shadow-soft"
            >
              <div>
                <div className="mb-4 aspect-[16/10] overflow-hidden rounded-xl">
                  <ProductArtwork
                    image={{ motif: cat.motif, palette: 'peach' }}
                    alt={cat.name}
                  />
                </div>
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${cat.accent}`}
                >
                  Handmade
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-ink-900 group-hover:text-blush-600">
                  {cat.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-500">
                  {cat.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-ink-900 group-hover:text-blush-600">
                Explore <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="bg-beige-100/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blush-600">
                Most Loved
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-ink-900 sm:text-4xl">
                Best Sellers
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-sm font-semibold text-blush-600 hover:underline"
            >
              Shop all
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers Banner */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-blush-200 bg-gradient-to-r from-blush-100 via-peach-50 to-lavender-100 p-8 sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-blush-600">
                <Tag className="h-3.5 w-3.5" />
                Special Boutique Offer
              </span>
              <h2 className="font-serif text-3xl font-bold text-ink-900 sm:text-4xl">
                Enjoy 10% Off Your First Handmade Order
              </h2>
              <p className="text-sm text-ink-700">
                Use code <strong>TUSHNIA10</strong> in your shopping bag, plus
                get free delivery across India on orders above{' '}
                {formatINR(storeConfig.freeShippingThreshold)}.
              </p>
            </div>
            <Link
              to="/shop"
              className="rounded-full bg-ink-900 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blush-600"
            >
              Claim Offer
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blush-600">
            Freshly Crafted
          </p>
          <h2 className="mt-1 font-serif text-3xl font-bold text-ink-900 sm:text-4xl">
            New Arrivals
          </h2>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-lavender-50/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blush-600">
              Handpicked by Nandini & Tushar
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-ink-900 sm:text-4xl">
              Featured Creations
            </h2>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose TUSHNIA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blush-600">
            Our Promise
          </p>
          <h2 className="mt-1 font-serif text-3xl font-bold text-ink-900 sm:text-4xl">
            Why Choose TUSHNIA
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: HeartHandshake,
              title: '100% Handmade in India',
              desc: 'Every petal, brooch, and gift box is crafted slowly by hand with genuine care.',
            },
            {
              icon: Sparkles,
              title: 'Everlasting Blooms',
              desc: 'Pipe cleaner and handmade flowers that stay vibrant for years without wilting.',
            },
            {
              icon: Gift,
              title: 'Personalized Gifting',
              desc: 'Choose pastel color themes and add custom gift notes tailored to your loved ones.',
            },
            {
              icon: PackageCheck,
              title: 'Safe Pan-India Delivery',
              desc: 'Cushioned protective packaging so delicate bouquets arrive ready to smile.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-beige-200 bg-white p-6 text-center shadow-card"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blush-50 text-blush-600">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-ink-900">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-500">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Reviews (Honest Empty State - No Invented Reviews) */}
      <section className="bg-beige-100/60 py-14">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blush-600">
            Verified Community
          </p>
          <h2 className="mt-1 font-serif text-3xl font-bold text-ink-900">
            Customer Reviews
          </h2>
          <div className="mt-6 rounded-2xl border border-beige-200 bg-white p-8 shadow-card">
            <p className="text-sm leading-relaxed text-ink-700">
              We believe in genuine feedback only. Verified customer reviews
              will appear here as orders are delivered and reviewed by real
              buyers.
            </p>
            <Link
              to="/shop"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-blush-50 px-5 py-2.5 text-xs font-semibold text-blush-600 transition hover:bg-blush-100"
            >
              Explore Our Creations
            </Link>
          </div>
        </div>
      </section>

      {/* Instagram Gallery */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blush-600">
              Studio Moments
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-ink-900">
              Follow Us {storeConfig.instagramHandle}
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-beige-200 bg-white px-4 py-2 text-xs font-semibold text-ink-700">
            <Instagram className="h-4 w-4 text-blush-500" />
            {storeConfig.instagramHandle}
          </span>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { motif: 'tulip', palette: 'blush', label: 'Velvet Tulips' },
            { motif: 'bouquet', palette: 'lavender', label: 'Pastel Bouquet' },
            { motif: 'brooch', palette: 'peach', label: 'Pearl Brooch' },
            { motif: 'gift', palette: 'beige', label: 'Gift Hampers' },
          ].map((tile) => (
            <Link
              key={tile.label}
              to="/shop"
              className="group relative aspect-square overflow-hidden rounded-2xl border border-beige-200 bg-white"
            >
              <ProductArtwork
                image={{ motif: tile.motif, palette: tile.palette }}
                alt={tile.label}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/60 to-transparent p-3 text-xs font-medium text-white opacity-0 transition group-hover:opacity-100">
                {tile.label}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="border-t border-beige-200 bg-blush-50/70 py-14">
        <div className="mx-auto max-w-xl px-4 text-center">
          <MailCheck className="mx-auto h-8 w-8 text-blush-500" />
          <h2 className="mt-3 font-serif text-3xl font-bold text-ink-900">
            Join the TUSHNIA Circle
          </h2>
          <p className="mt-2 text-sm text-ink-700">
            Get notified about seasonal handmade drops, festive gift boxes, and
            quiet studio updates.
          </p>
          {subscribed ? (
            <p className="mt-5 rounded-xl border border-blush-200 bg-white px-4 py-3 text-sm font-medium text-blush-600">
              Thank you for subscribing! We look forward to sharing our next
              handmade collection with you.
            </p>
          ) : (
            <form
              onSubmit={handleNewsletter}
              className="mt-6 flex flex-col gap-2 sm:flex-row"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 rounded-full border border-beige-200 bg-white px-5 py-3 text-sm text-ink-900 focus:border-blush-400 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-ink-900 px-7 py-3 text-sm font-semibold text-white transition hover:bg-blush-600"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
