import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatINR, getEffectivePrice } from '../utils/currency'
import { storeConfig } from '../config/storeConfig'
import ProductArtwork from '../components/ProductArtwork'

export default function CartPage() {
  const {
    cart,
    subtotal,
    discount,
    shipping,
    total,
    couponCode,
    updateQuantity,
    removeFromCart,
    applyCoupon,
  } = useStore()

  const [codeInput, setCodeInput] = useState(couponCode)
  const [couponMsg, setCouponMsg] = useState('')

  const handleCoupon = (e) => {
    e.preventDefault()
    const res = applyCoupon(codeInput)
    setCouponMsg(res.message)
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blush-50 text-blush-500">
          <ShoppingBag className="h-7 w-7" />
        </div>
        <h1 className="mt-4 font-serif text-3xl font-bold text-ink-900">
          Your Shopping Bag is Empty
        </h1>
        <p className="mt-2 text-sm text-ink-500">
          Explore our handmade pipe cleaner flowers, bouquets, and personalized
          gifts to add something special.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink-900 px-7 py-3 text-sm font-semibold text-white hover:bg-blush-600"
        >
          Browse Creations
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-cream-50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl font-bold text-ink-900">
          Shopping Bag
        </h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {cart.map((item) => {
              const unitPrice = getEffectivePrice(item.product)
              return (
                <div
                  key={item.key}
                  className="flex flex-col gap-4 rounded-2xl border border-beige-200 bg-white p-4 sm:flex-row sm:items-center"
                >
                  <Link
                    to={`/product/${item.product.slug}`}
                    className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-cream-100"
                  >
                    <ProductArtwork
                      image={item.product.images?.[0]}
                      alt={item.product.name}
                    />
                  </Link>

                  <div className="flex-1">
                    <Link
                      to={`/product/${item.product.slug}`}
                      className="font-serif text-xl font-semibold text-ink-900 hover:text-blush-600"
                    >
                      {item.product.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-ink-500">
                      {item.selectedColor && `Color: ${item.selectedColor}`}
                      {item.selectedSize && ` • Size: ${item.selectedSize}`}
                    </p>
                    {item.customNote && (
                      <p className="mt-1 text-xs italic text-blush-600">
                        Note: {item.customNote}
                      </p>
                    )}
                    <p className="mt-2 text-sm font-bold text-ink-900">
                      {formatINR(unitPrice)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="flex items-center rounded-full border border-beige-200 bg-cream-50 px-1.5 py-0.5">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        className="p-1.5 text-ink-700 hover:text-blush-600"
                        aria-label="Decrease"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-7 text-center text-xs font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        className="p-1.5 text-ink-700 hover:text-blush-600"
                        aria-label="Increase"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      className="rounded-lg p-2 text-ink-300 transition hover:bg-rose-50 hover:text-rose-600"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Summary */}
          <div className="h-fit rounded-3xl border border-beige-200 bg-white p-6 shadow-card">
            <h2 className="font-serif text-2xl font-bold text-ink-900">
              Order Summary
            </h2>

            <form onSubmit={handleCoupon} className="mt-5 flex gap-2">
              <div className="relative flex-1">
                <Tag className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-300" />
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder="Coupon (try TUSHNIA10)"
                  className="w-full rounded-xl border border-beige-200 py-2 pl-9 pr-3 text-xs uppercase focus:border-blush-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-beige-200 px-4 py-2 text-xs font-semibold text-ink-900 hover:bg-blush-100"
              >
                Apply
              </button>
            </form>
            {couponMsg && (
              <p className="mt-1.5 text-xs text-blush-600">{couponMsg}</p>
            )}

            <div className="mt-6 space-y-3 border-t border-beige-200 pt-4 text-sm">
              <div className="flex justify-between text-ink-700">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount ({couponCode})</span>
                  <span>-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-ink-700">
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? (
                    <span className="font-semibold text-emerald-700">FREE</span>
                  ) : (
                    formatINR(shipping)
                  )}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-[11px] text-ink-500">
                  Add {formatINR(storeConfig.freeShippingThreshold - (subtotal - discount))}{' '}
                  more for free Pan-India delivery.
                </p>
              )}
              <div className="flex justify-between border-t border-beige-200 pt-3 text-base font-bold text-ink-900">
                <span>Total</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-ink-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blush-600"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
