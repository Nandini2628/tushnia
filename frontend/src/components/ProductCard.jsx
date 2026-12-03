import { Heart, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { formatINR, getDiscountPercent, getEffectivePrice } from '../utils/currency'
import ProductArtwork from './ProductArtwork'

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore()
  const wishlisted = isWishlisted(product.id)
  const effectivePrice = getEffectivePrice(product)
  const discountPct = getDiscountPercent(product)

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-beige-200/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="relative aspect-[4/4.3] overflow-hidden bg-cream-100">
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <ProductArtwork image={product.images?.[0]} alt={product.name} />
        </Link>

        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {discountPct > 0 && (
            <span className="rounded-full bg-blush-500 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white">
              {discountPct}% OFF
            </span>
          )}
          {product.isNewArrival && (
            <span className="rounded-full bg-lavender-100 px-2.5 py-0.5 text-[11px] font-medium text-ink-900">
              New
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink-700 shadow-sm backdrop-blur transition hover:scale-105 hover:text-blush-500"
        >
          <Heart
            className={`h-4 w-4 ${wishlisted ? 'fill-blush-500 text-blush-500' : ''}`}
          />
        </button>

        <div className="pointer-events-none absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            disabled={product.stock <= 0}
            onClick={() => addToCart(product)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink-900/90 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-blush-600 disabled:cursor-not-allowed disabled:bg-ink-300"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {product.stock > 0 ? 'Quick Add to Bag' : 'Out of Stock'}
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-ink-500">
            {product.category}
          </p>
          <Link to={`/product/${product.slug}`}>
            <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-ink-900 transition group-hover:text-blush-600">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-ink-900">
              {formatINR(effectivePrice)}
            </span>
            {product.discountPrice && product.discountPrice < product.price && (
              <span className="text-xs text-ink-300 line-through">
                {formatINR(product.price)}
              </span>
            )}
          </div>
          <span className="text-[11px] text-ink-500">
            {product.stock > 0 ? `Prep: ${product.prepTime}` : 'Sold out'}
          </span>
        </div>
      </div>
    </div>
  )
}
