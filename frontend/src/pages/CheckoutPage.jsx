import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  Copy,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Truck,
} from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { storeConfig, isPlaceholderWhatsApp } from '../config/storeConfig'
import { formatINR, getEffectivePrice } from '../utils/currency'
import { buildWhatsAppUrl, formatOrderWhatsAppMessage } from '../utils/whatsapp'

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Other Indian State / UT',
]

export default function CheckoutPage() {
  const {
    cart,
    subtotal,
    discount,
    couponCode,
    shipping,
    total,
    clearCart,
    showToast,
  } = useStore()

  const [customer, setCustomer] = useState({
    fullName: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: 'Maharashtra',
    pincode: '',
    orderNotes: '',
  })
  const [paymentMethod, setPaymentMethod] = useState('COD')
  const [upiReference, setUpiReference] = useState('')
  const [error, setError] = useState('')
  const [submittedOrder, setSubmittedOrder] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    const cleanPhone = customer.phone.replace(/\D/g, '')
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit Indian mobile number.')
      return
    }
    if (!/^\d{6}$/.test(customer.pincode.trim())) {
      setError('Please enter a valid 6-digit Indian PIN code.')
      return
    }

    const message = formatOrderWhatsAppMessage({
      items: cart,
      subtotal,
      shipping,
      discount,
      couponCode,
      total,
      customer,
      paymentMethod,
      upiReference: upiReference.trim(),
    })

    const whatsappUrl = buildWhatsAppUrl(message)
    const orderRecord = {
      id: `TSH-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      items: cart.map((item) => ({
        name: item.product.name,
        sku: item.product.sku,
        quantity: item.quantity,
        unitPrice: getEffectivePrice(item.product),
        selectedColor: item.selectedColor,
        selectedSize: item.selectedSize,
        customNote: item.customNote,
      })),
      subtotal,
      discount,
      shipping,
      total,
      paymentMethod,
      upiReference: upiReference.trim(),
      status:
        paymentMethod === 'UPI'
          ? 'Pending UPI Verification'
          : 'Sent via WhatsApp (COD)',
      customer,
      message,
      whatsappUrl,
    }

    try {
      const existing = JSON.parse(localStorage.getItem('tushnia_orders_v1') || '[]')
      localStorage.setItem(
        'tushnia_orders_v1',
        JSON.stringify([orderRecord, ...existing])
      )
    } catch {
      // Ignore storage errors
    }

    setSubmittedOrder(orderRecord)
    clearCart()
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  const copyMessage = async () => {
    if (!submittedOrder) return
    try {
      await navigator.clipboard.writeText(submittedOrder.message)
      showToast('Order summary copied to clipboard')
    } catch {
      showToast('Please copy the summary manually', 'info')
    }
  }

  if (submittedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-14 sm:py-20">
        <div className="rounded-3xl border border-beige-200 bg-white p-8 shadow-soft">
          <div className="flex items-center gap-3 text-emerald-700">
            <CheckCircle2 className="h-8 w-8 shrink-0" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider">
                Order Draft Ready • {submittedOrder.id}
              </p>
              <h1 className="font-serif text-3xl font-bold text-ink-900">
                Complete Your Order on WhatsApp
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-ink-700">
            Your order details have been saved locally and formatted for{' '}
            <strong>{storeConfig.brandName}</strong>. Please send the message in
            WhatsApp to confirm preparation and delivery.
          </p>

          {isPlaceholderWhatsApp() && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
              Note: Business WhatsApp number is currently a placeholder (
              <code>{storeConfig.whatsappNumber}</code>). Configure{' '}
              <code>VITE_WHATSAPP_NUMBER</code> in <code>.env</code> before
              going live.
            </div>
          )}

          {submittedOrder.paymentMethod === 'UPI' && (
            <div className="mt-4 rounded-xl border border-blush-200 bg-blush-50 p-4 text-xs text-ink-700">
              <strong>Manual UPI Verification:</strong> UPI payments to{' '}
              <code>{storeConfig.upiId}</code> are manually verified by our
              team on WhatsApp before dispatch.
            </div>
          )}

          <pre className="mt-5 max-h-60 overflow-auto whitespace-pre-wrap rounded-2xl border border-beige-200 bg-cream-50 p-4 text-xs text-ink-700">
            {submittedOrder.message}
          </pre>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={submittedOrder.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              Open WhatsApp Order
            </a>
            <button
              type="button"
              onClick={copyMessage}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-beige-200 bg-white px-5 py-3 text-sm font-semibold text-ink-900 hover:bg-beige-100"
            >
              <Copy className="h-4 w-4" />
              Copy Summary
            </button>
          </div>

          <div className="mt-6 flex justify-between border-t border-beige-200 pt-4 text-xs">
            <Link to="/orders" className="font-semibold text-blush-600 hover:underline">
              View in My Orders
            </Link>
            <Link to="/shop" className="font-semibold text-ink-700 hover:underline">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-ink-900">
          Your Bag is Empty
        </h1>
        <p className="mt-2 text-sm text-ink-500">
          Add handmade items to your bag before checking out.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-full bg-ink-900 px-7 py-3 text-sm font-semibold text-white"
        >
          Go to Shop
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-cream-50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl font-bold text-ink-900">
          WhatsApp Checkout
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Enter your Indian delivery details and choose Cash on Delivery or
          Manual UPI.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 grid gap-8 lg:grid-cols-3"
        >
          <div className="space-y-6 lg:col-span-2">
            {/* Delivery Address */}
            <div className="rounded-3xl border border-beige-200 bg-white p-6 shadow-card">
              <h2 className="font-serif text-2xl font-bold text-ink-900">
                Delivery Address (India)
              </h2>

              {error && (
                <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                  {error}
                </div>
              )}

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-ink-700">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customer.fullName}
                    onChange={(e) =>
                      setCustomer({ ...customer, fullName: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-beige-200 px-4 py-2.5 text-sm focus:border-blush-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-ink-700">
                    Mobile Number (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customer.phone}
                    onChange={(e) =>
                      setCustomer({ ...customer, phone: e.target.value })
                    }
                    placeholder="10-digit mobile number"
                    className="mt-1.5 w-full rounded-xl border border-beige-200 px-4 py-2.5 text-sm focus:border-blush-400 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-ink-700">
                    Address Line 1 (House / Flat / Street) *
                  </label>
                  <input
                    type="text"
                    required
                    value={customer.addressLine1}
                    onChange={(e) =>
                      setCustomer({ ...customer, addressLine1: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-beige-200 px-4 py-2.5 text-sm focus:border-blush-400 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-ink-700">
                    Address Line 2 / Landmark (Optional)
                  </label>
                  <input
                    type="text"
                    value={customer.addressLine2}
                    onChange={(e) =>
                      setCustomer({ ...customer, addressLine2: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-beige-200 px-4 py-2.5 text-sm focus:border-blush-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-ink-700">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={customer.city}
                    onChange={(e) =>
                      setCustomer({ ...customer, city: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-beige-200 px-4 py-2.5 text-sm focus:border-blush-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-ink-700">
                    State *
                  </label>
                  <select
                    value={customer.state}
                    onChange={(e) =>
                      setCustomer({ ...customer, state: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-beige-200 bg-white px-4 py-2.5 text-sm focus:border-blush-400 focus:outline-none"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-ink-700">
                    PIN Code *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={customer.pincode}
                    onChange={(e) =>
                      setCustomer({ ...customer, pincode: e.target.value })
                    }
                    placeholder="6-digit PIN"
                    className="mt-1.5 w-full rounded-xl border border-beige-200 px-4 py-2.5 text-sm focus:border-blush-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-ink-700">
                    Gift / Delivery Notes (Optional)
                  </label>
                  <input
                    type="text"
                    value={customer.orderNotes}
                    onChange={(e) =>
                      setCustomer({ ...customer, orderNotes: e.target.value })
                    }
                    placeholder="e.g., Birthday gift wrap"
                    className="mt-1.5 w-full rounded-xl border border-beige-200 px-4 py-2.5 text-sm focus:border-blush-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="rounded-3xl border border-beige-200 bg-white p-6 shadow-card">
              <h2 className="font-serif text-2xl font-bold text-ink-900">
                Payment Method
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('COD')}
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                    paymentMethod === 'COD'
                      ? 'border-ink-900 bg-blush-50/60'
                      : 'border-beige-200 bg-white hover:border-blush-300'
                  }`}
                >
                  <Truck className="mt-0.5 h-5 w-5 text-blush-600" />
                  <div>
                    <p className="text-sm font-semibold text-ink-900">
                      Cash on Delivery (COD)
                    </p>
                    <p className="mt-0.5 text-xs text-ink-500">
                      Pay when your handmade parcel arrives.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('UPI')}
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                    paymentMethod === 'UPI'
                      ? 'border-ink-900 bg-blush-50/60'
                      : 'border-beige-200 bg-white hover:border-blush-300'
                  }`}
                >
                  <Smartphone className="mt-0.5 h-5 w-5 text-blush-600" />
                  <div>
                    <p className="text-sm font-semibold text-ink-900">
                      Manual UPI Payment
                    </p>
                    <p className="mt-0.5 text-xs text-ink-500">
                      Pay via UPI & share UTR for manual verification.
                    </p>
                  </div>
                </button>
              </div>

              {paymentMethod === 'UPI' && (
                <div className="mt-4 rounded-2xl border border-blush-200 bg-blush-50/50 p-4 text-xs text-ink-700">
                  <p>
                    <strong>Configured UPI ID:</strong>{' '}
                    <code className="rounded bg-white px-2 py-0.5 font-semibold text-ink-900">
                      {storeConfig.upiId}
                    </code>
                  </p>
                  <p className="mt-1.5 text-ink-500">
                    You can pay after confirming availability on WhatsApp, or
                    enter your UTR / Transaction ID below if already paid.
                    Orders are confirmed only after manual admin verification.
                  </p>
                  <input
                    type="text"
                    value={upiReference}
                    onChange={(e) => setUpiReference(e.target.value)}
                    placeholder="Optional: UPI Transaction / UTR Reference"
                    className="mt-3 w-full rounded-xl border border-beige-200 bg-white px-3.5 py-2 text-xs focus:border-blush-400 focus:outline-none"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Summary */}
          <div className="h-fit rounded-3xl border border-beige-200 bg-white p-6 shadow-card">
            <h2 className="font-serif text-2xl font-bold text-ink-900">
              Order Summary
            </h2>
            <div className="mt-4 space-y-3 border-b border-beige-200 pb-4 text-xs">
              {cart.map((item) => (
                <div key={item.key} className="flex justify-between gap-2">
                  <span className="text-ink-700">
                    {item.product.name} × {item.quantity}
                  </span>
                  <span className="font-semibold text-ink-900">
                    {formatINR(getEffectivePrice(item.product) * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2 text-sm">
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
                <span>{shipping === 0 ? 'FREE' : formatINR(shipping)}</span>
              </div>
              <div className="flex justify-between border-t border-beige-200 pt-3 text-base font-bold text-ink-900">
                <span>Total Payable</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              Place Order via WhatsApp
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-ink-500">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              No fake online gateway • Direct WhatsApp confirmation
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}
