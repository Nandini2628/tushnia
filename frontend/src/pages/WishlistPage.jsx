import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatINR, getEffectivePrice } from '../utils/currency'
import ProductArtwork from '../components/ProductArtwork'

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useStore()

  if (wishlist.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blush-50 text-blush-500">
          <Heart className="h-7 w-7" />
        </div>
        <h1 className="mt-4 font-serif text-3xl font-bold text-ink-900">
          Your Wishlist is Empty
        </h1>
        <p className="mt-2 text-sm text-ink-500">
          Tap the heart icon on any handmade item to save it for later.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-full bg-ink-900 px-7 py-3 text-sm font-semibold text-white hover:bg-blush-600"
        >
          Discover Creations
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-cream-50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl font-bold text-ink-900">
          Saved Wishlist ({wishlist.length})
        </h1>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {wishlist.map((product) => (
            <div
              key={product.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-beige-200 bg-white shadow-card"
            >
              <Link
                to={`/product/${product.slug}`}
                className="aspect-square bg-cream-100"
              >
                <ProductArtwork
                  image={product.images?.[0]}
                  alt={product.name}
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <Link
                    to={`/product/${product.slug}`}
                    className="font-serif text-lg font-semibold text-ink-900 hover:text-blush-600"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1 text-sm font-bold text-ink-900">
                    {formatINR(getEffectivePrice(product))}
                  </p>
                </div>
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-ink-900 px-3 py-2 text-xs font-semibold text-white hover:bg-blush-600"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Move to Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    aria-label="Remove from wishlist"
                    className="rounded-xl border border-beige-200 p-2 text-ink-500 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
