import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle, Package, UserCheck } from 'lucide-react'
import { formatINR } from '../utils/currency'
import { useStore } from '../context/StoreContext'

const USER_KEY = 'tushnia_local_user_v1'

export function LoginPage() {
  const { showToast } = useStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    localStorage.setItem(
      USER_KEY,
      JSON.stringify({ name: email.split('@')[0], email })
    )
    showToast('Signed in locally (storefront preview mode)')
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-3xl border border-beige-200 bg-white p-8 shadow-card">
        <h1 className="font-serif text-3xl font-bold text-ink-900">
          Customer Login
        </h1>
        <p className="mt-1 text-xs text-ink-500">
          Storefront preview mode: full server authentication activates when
          the FastAPI backend is connected.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-semibold text-ink-700">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-beige-200 px-4 py-2.5 text-sm focus:border-blush-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-ink-700">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-beige-200 px-4 py-2.5 text-sm focus:border-blush-400 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-ink-900 py-3 text-sm font-semibold text-white hover:bg-blush-600"
          >
            Sign In
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-ink-500">
          New to TUSHNIA?{' '}
          <Link to="/register" className="font-semibold text-blush-600 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  )
}

export function RegisterPage() {
  const { showToast } = useStore()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    localStorage.setItem(USER_KEY, JSON.stringify({ name, email }))
    showToast('Account profile saved locally')
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-3xl border border-beige-200 bg-white p-8 shadow-card">
        <h1 className="font-serif text-3xl font-bold text-ink-900">
          Create Account
        </h1>
        <p className="mt-1 text-xs text-ink-500">
          Save your profile locally while browsing TUSHNIA.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-semibold text-ink-700">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-beige-200 px-4 py-2.5 text-sm focus:border-blush-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-ink-700">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-beige-200 px-4 py-2.5 text-sm focus:border-blush-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-ink-700">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-beige-200 px-4 py-2.5 text-sm focus:border-blush-400 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-ink-900 py-3 text-sm font-semibold text-white hover:bg-blush-600"
          >
            Register
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-ink-500">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-blush-600 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}

export function AccountPage() {
  let user = null
  try {
    user = JSON.parse(localStorage.getItem(USER_KEY) || 'null')
  } catch {
    user = null
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <div className="rounded-3xl border border-beige-200 bg-white p-8 shadow-card">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blush-50 text-blush-600">
            <UserCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-serif text-3xl font-bold text-ink-900">
              My Account
            </h1>
            <p className="text-xs text-ink-500">
              {user ? `Signed in as ${user.email}` : 'Guest browsing mode'}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            to="/orders"
            className="rounded-2xl border border-beige-200 p-5 transition hover:border-blush-300 hover:bg-blush-50/40"
          >
            <h2 className="font-serif text-xl font-semibold text-ink-900">
              My Orders
            </h2>
            <p className="mt-1 text-xs text-ink-500">
              View your WhatsApp order drafts and status.
            </p>
          </Link>
          <Link
            to="/wishlist"
            className="rounded-2xl border border-beige-200 p-5 transition hover:border-blush-300 hover:bg-blush-50/40"
          >
            <h2 className="font-serif text-xl font-semibold text-ink-900">
              Saved Wishlist
            </h2>
            <p className="mt-1 text-xs text-ink-500">
              Revisit your favourite handmade flowers and gifts.
            </p>
          </Link>
        </div>

        {!user && (
          <div className="mt-6 flex gap-3">
            <Link
              to="/login"
              className="rounded-full bg-ink-900 px-6 py-2.5 text-xs font-semibold text-white hover:bg-blush-600"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="rounded-full border border-beige-200 px-6 py-2.5 text-xs font-semibold text-ink-900 hover:bg-beige-100"
            >
              Create Account
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export function OrdersPage() {
  let orders = []
  try {
    orders = JSON.parse(localStorage.getItem('tushnia_orders_v1') || '[]')
  } catch {
    orders = []
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <h1 className="font-serif text-4xl font-bold text-ink-900">My Orders</h1>
      <p className="mt-1 text-sm text-ink-500">
        Orders placed via WhatsApp checkout from this browser are listed below.
      </p>

      {orders.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-beige-200 bg-white p-12 text-center">
          <Package className="mx-auto h-8 w-8 text-blush-500" />
          <p className="mt-3 font-serif text-2xl font-semibold text-ink-900">
            No Orders Yet
          </p>
          <p className="mt-1 text-sm text-ink-500">
            Once you place an order via WhatsApp checkout, it will appear here.
          </p>
          <Link
            to="/shop"
            className="mt-5 inline-block rounded-full bg-ink-900 px-6 py-2.5 text-xs font-semibold text-white"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl border border-beige-200 bg-white p-6 shadow-card"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-beige-200 pb-3">
                <div>
                  <span className="text-xs font-bold text-ink-900">
                    Order #{order.id}
                  </span>
                  <span className="ml-3 text-xs text-ink-500">
                    {new Date(order.createdAt).toLocaleDateString('en-IN')}
                  </span>
                </div>
                <span className="rounded-full bg-blush-50 px-3 py-1 text-xs font-semibold text-blush-600">
                  {order.status}
                </span>
              </div>

              <div className="mt-3 space-y-1 text-xs text-ink-700">
                {order.items.map((item, idx) => (
                  <p key={idx}>
                    {item.name} × {item.quantity} —{' '}
                    {formatINR(item.unitPrice * item.quantity)}
                  </p>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2">
                <p className="text-sm font-bold text-ink-900">
                  Total: {formatINR(order.total)} ({order.paymentMethod})
                </p>
                <a
                  href={order.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Resend on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
