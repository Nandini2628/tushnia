import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Clock,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react'
import { products } from '../data/products'
import { useStore } from '../context/StoreContext'
import { formatINR, getDiscountPercent, getEffectivePrice } from '../utils/currency'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { storeConfig } from '../config/storeConfig'
import ProductArtwork from '../components/ProductArtwork'
import ProductCard from '../components/ProductCard'

export default function ProductDetailPage() {
  const { slug } = useParams()
  const { addToCart, toggleWishlist, isWishlisted, showToast } = useStore()

  const product = products.find((p) => p.slug === slug)
  const [selectedImageIdx, setSelectedImageIdx] = useState(0)
  const [selectedColor, setSelectedColor] = useState('')
  const [selectedSize, setSelectedSize] = useState('')
  const [customNote, setCustomNote] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [reviews, setReviews] = useState([])
  const [reviewForm, setReviewForm] = useState({ name: '', rating: 5, comment: '' })

  useEffect(() => {
    if (product) {
      setSelectedImageIdx(0)
      setSelectedColor(product.colors?.[0] || '')
      setSelectedSize(product.sizes?.[0] || '')
      setCustomNote('')
      setQuantity(1)
      setReviews(product.reviews || [])
    }
  }, [product])

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-ink-900">
          Creation Not Found
        </h1>
        <p className="mt-2 text-sm text-ink-500">
          This handmade item may have moved or is no longer available.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-xs font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Shop
        </Link>
      </div>
    )
  }

  const effectivePrice = getEffectivePrice(product)
  const discountPct = getDiscountPercent(product)
  const wishlisted = isWishlisted(product.id)
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const handleAddToCart = () => {
    addToCart(product, {
      quantity,
      selectedColor,
      selectedSize,
      customNote: customNote.trim(),
    })
  }

  const handleReviewSubmit = (e) => {
    e.preventDefault()
    if (!reviewForm.name.trim() || !reviewForm.comment.trim()) return
    setReviews((prev) => [
      {
        id: Date.now(),
        name: reviewForm.name.trim(),
        rating: reviewForm.rating,
        comment: reviewForm.comment.trim(),
        date: new Date().toLocaleDateString('en-IN'),
      },
      ...prev,
    ])
    setReviewForm({ name: '', rating: 5, comment: '' })
    showToast('Thank you! Your review has been added.')
  }

  const whatsappInquiry = buildWhatsAppUrl(
    `Hello ${storeConfig.brandName}! I would like to ask about *${product.name}* (SKU: ${product.sku}).`
  )

  return (
    <div className="bg-cream-50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-500 hover:text-blush-600"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Shop
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-2">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-3xl border border-beige-200 bg-white p-4 shadow-card">
              <ProductArtwork
                image={product.images?.[selectedImageIdx]}
                alt={product.name}
                className="rounded-2xl"
              />
            </div>

            {product.images?.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`aspect-square overflow-hidden rounded-2xl border bg-white p-1.5 transition ${
                      selectedImageIdx === idx
                        ? 'border-blush-500 ring-2 ring-blush-200'
                        : 'border-beige-200 hover:border-blush-300'
                    }`}
                  >
                    <ProductArtwork
                      image={img}
                      alt={img.label || product.name}
                      className="rounded-xl"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info & Actions */}
          <div className="space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-blush-50 px-3 py-1 font-semibold text-blush-600">
                  {product.category}
                </span>
                <span className="text-ink-500">SKU: {product.sku}</span>
                <span
                  className={`font-semibold ${
                    product.stock > 0 ? 'text-emerald-700' : 'text-rose-600'
                  }`}
                >
                  {product.stock > 0
                    ? `In Stock (${product.stock} available)`
                    : 'Out of Stock'}
                </span>
              </div>

              <h1 className="mt-3 font-serif text-3xl font-bold text-ink-900 sm:text-4xl">
                {product.name}
              </h1>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-2xl font-bold text-ink-900">
                  {formatINR(effectivePrice)}
                </span>
                {discountPct > 0 && (
                  <>
                    <span className="text-base text-ink-300 line-through">
                      {formatINR(product.price)}
                    </span>
                    <span className="rounded-full bg-blush-500 px-2.5 py-0.5 text-xs font-semibold text-white">
                      Save {discountPct}%
                    </span>
                  </>
                )}
              </div>
              <p className="mt-1 text-xs text-ink-500">
                Inclusive of handmade crafting. Shipping calculated at checkout.
              </p>
            </div>

            <p className="text-sm leading-relaxed text-ink-700">
              {product.description}
            </p>

            {/* Color Options */}
            {product.colors?.length > 0 && (
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-ink-700">
                  Color Theme: <span className="text-blush-600">{selectedColor}</span>
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                        selectedColor === color
                          ? 'border-ink-900 bg-ink-900 text-white'
                          : 'border-beige-200 bg-white text-ink-700 hover:border-blush-300'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Options */}
            {product.sizes?.length > 0 && (
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-ink-700">
                  Size / Variant
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                        selectedSize === size
                          ? 'border-ink-900 bg-ink-900 text-white'
                          : 'border-beige-200 bg-white text-ink-700 hover:border-blush-300'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Customization */}
            {product.customizable && (
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-700">
                  <Sparkles className="h-3.5 w-3.5 text-blush-500" />
                  Customization Note (Optional)
                </label>
                <p className="mt-0.5 text-xs text-ink-500">
                  {product.customizationNote}
                </p>
                <input
                  type="text"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="e.g., Gift card message or preferred pastel shade"
                  className="mt-2 w-full rounded-xl border border-beige-200 bg-white px-4 py-2.5 text-sm text-ink-900 focus:border-blush-400 focus:outline-none"
                />
              </div>
            )}

            {/* Quantity + Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex items-center rounded-full border border-beige-200 bg-white px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2 text-ink-700 hover:text-blush-600"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-semibold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stock || 99, q + 1))
                  }
                  className="p-2 text-ink-700 hover:text-blush-600"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                disabled={product.stock <= 0}
                onClick={handleAddToCart}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-ink-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blush-600 disabled:bg-ink-300"
              >
                <ShoppingBag className="h-4 w-4" />
                {product.stock > 0 ? 'Add to Shopping Bag' : 'Out of Stock'}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-beige-200 bg-white text-ink-700 transition hover:border-blush-300 hover:text-blush-600"
                aria-label="Save to Wishlist"
              >
                <Heart
                  className={`h-5 w-5 ${wishlisted ? 'fill-blush-500 text-blush-500' : ''}`}
                />
              </button>
            </div>

            <a
              href={whatsappInquiry}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/70 px-6 py-3 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100"
            >
              <MessageCircle className="h-4 w-4" />
              Ask About Customizing This on WhatsApp
            </a>

            {/* Preparation & Shipping */}
            <div className="grid gap-3 rounded-2xl border border-beige-200 bg-white p-4 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 text-blush-500" />
                <div>
                  <p className="text-xs font-semibold text-ink-900">
                    Handmade Preparation Time
                  </p>
                  <p className="text-xs text-ink-500">{product.prepTime}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 h-4 w-4 text-blush-500" />
                <div>
                  <p className="text-xs font-semibold text-ink-900">
                    Estimated Shipping
                  </p>
                  <p className="text-xs text-ink-500">{product.shippingTime}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <section className="mt-16 border-t border-beige-200 pt-12">
          <h2 className="font-serif text-3xl font-bold text-ink-900">
            Customer Reviews
          </h2>
          <div className="mt-6 grid gap-8 lg:grid-cols-2">
            <div>
              {reviews.length === 0 ? (
                <div className="rounded-2xl border border-beige-200 bg-white p-6 text-sm text-ink-500">
                  No reviews yet for this creation. Once you receive your
                  handmade order, share your experience here!
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-2xl border border-beige-200 bg-white p-5"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-ink-900">
                          {rev.name}
                        </p>
                        <span className="text-xs text-ink-500">{rev.date}</span>
                      </div>
                      <p className="mt-1 text-xs text-blush-600">
                        {'★'.repeat(rev.rating)}
                      </p>
                      <p className="mt-2 text-sm text-ink-700">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={handleReviewSubmit}
              className="rounded-2xl border border-beige-200 bg-white p-6 space-y-4"
            >
              <h3 className="font-serif text-xl font-semibold text-ink-900">
                Write a Review
              </h3>
              <input
                type="text"
                required
                value={reviewForm.name}
                onChange={(e) =>
                  setReviewForm({ ...reviewForm, name: e.target.value })
                }
                placeholder="Your Name"
                className="w-full rounded-xl border border-beige-200 px-4 py-2.5 text-sm focus:border-blush-400 focus:outline-none"
              />
              <select
                value={reviewForm.rating}
                onChange={(e) =>
                  setReviewForm({ ...reviewForm, rating: Number(e.target.value) })
                }
                className="w-full rounded-xl border border-beige-200 px-4 py-2.5 text-sm focus:border-blush-400 focus:outline-none"
              >
                <option value={5}>5 Stars — Loved it</option>
                <option value={4}>4 Stars — Very nice</option>
                <option value={3}>3 Stars — Good</option>
                <option value={2}>2 Stars — Fair</option>
                <option value={1}>1 Star — Needs improvement</option>
              </select>
              <textarea
                rows={3}
                required
                value={reviewForm.comment}
                onChange={(e) =>
                  setReviewForm({ ...reviewForm, comment: e.target.value })
                }
                placeholder="Share your honest thoughts..."
                className="w-full rounded-xl border border-beige-200 px-4 py-2.5 text-sm focus:border-blush-400 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-ink-900 px-6 py-2.5 text-xs font-semibold text-white hover:bg-blush-600"
              >
                Submit Review
              </button>
            </form>
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="font-serif text-3xl font-bold text-ink-900">
              You May Also Love
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
