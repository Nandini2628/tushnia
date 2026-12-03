import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { storeConfig } from '../config/storeConfig'
import { formatINR } from '../utils/currency'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop All' },
  { to: '/collections/pipe-cleaner-flowers', label: 'Pipe Cleaner Flowers' },
  { to: '/collections/flower-bouquets', label: 'Flower Bouquets' },
  { to: '/collections/brooches', label: 'Brooches' },
  { to: '/collections/handmade-gifts', label: 'Handmade Gifts' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { cartCount, wishlist } = useStore()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    const trimmed = query.trim()
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop')
    setSearchOpen(false)
    setMobileOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-beige-200/80">
      <div className="bg-ink-900 px-4 py-2 text-center text-xs font-medium tracking-wide text-cream-50">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-blush-300" />
          Handmade in India • Free shipping above{' '}
          {formatINR(storeConfig.freeShippingThreshold)} • Use{' '}
          <strong className="text-blush-200">TUSHNIA10</strong> for 10% off
        </span>
      </div>

      <nav className="glass-nav">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-lg p-1.5 text-ink-700 hover:bg-blush-50 lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link to="/" className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-[0.14em] text-ink-900 sm:text-3xl">
                {storeConfig.brandName}
              </span>
              <span className="hidden text-[10px] tracking-[0.18em] text-ink-500 sm:block">
                HANDMADE WITH LOVE
              </span>
            </Link>
          </div>

          <div className="hidden items-center gap-5 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-xs font-medium tracking-wide transition-colors hover:text-blush-600 ${
                    isActive
                      ? 'text-blush-600 underline decoration-blush-300 underline-offset-8'
                      : 'text-ink-700'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              className="rounded-full p-2 text-ink-700 transition hover:bg-blush-50 hover:text-blush-600"
              aria-label="Search products"
            >
              <Search className="h-5 w-5" />
            </button>

            <Link
              to="/wishlist"
              className="relative rounded-full p-2 text-ink-700 transition hover:bg-blush-50 hover:text-blush-600"
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-blush-500 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to="/account"
              className="hidden rounded-full p-2 text-ink-700 transition hover:bg-blush-50 hover:text-blush-600 sm:inline-flex"
              aria-label="My Account"
            >
              <User className="h-5 w-5" />
            </Link>

            <Link
              to="/cart"
              className="relative flex items-center gap-1.5 rounded-full bg-blush-50 px-3 py-2 text-ink-900 transition hover:bg-blush-100"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="h-4 w-4 text-blush-600" />
              <span className="text-xs font-semibold">{cartCount}</span>
            </Link>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-beige-200 bg-cream-50 px-4 py-3">
            <form
              onSubmit={handleSearch}
              className="mx-auto flex max-w-2xl items-center gap-2"
            >
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pipe cleaner tulips, bouquets, brooches, gifts..."
                className="w-full rounded-xl border border-beige-200 bg-white px-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-300 focus:border-blush-400 focus:outline-none"
                autoFocus
              />
              <button
                type="submit"
                className="rounded-xl bg-ink-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-blush-600"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {mobileOpen && (
          <div className="border-t border-beige-200 bg-cream-50 px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2 text-sm font-medium ${
                      isActive
                        ? 'bg-blush-50 text-blush-600'
                        : 'text-ink-700 hover:bg-beige-100'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-2 flex gap-2 border-t border-beige-200 pt-3">
                <Link
                  to="/account"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-xl border border-beige-200 bg-white py-2 text-center text-xs font-semibold text-ink-700"
                >
                  My Account
                </Link>
                <Link
                  to="/orders"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-xl border border-beige-200 bg-white py-2 text-center text-xs font-semibold text-ink-700"
                >
                  My Orders
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
