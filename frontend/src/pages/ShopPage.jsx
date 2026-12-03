import { useEffect, useMemo, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { categories, products } from '../data/products'
import { getEffectivePrice } from '../utils/currency'
import ProductCard from '../components/ProductCard'

const COLLECTION_MAP = {
  'pipe-cleaner-flowers': 'Pipe Cleaner Flowers',
  'flower-bouquets': 'Handmade Flower Bouquets',
  'artificial-arrangements': 'Artificial Flower Arrangements',
  brooches: 'Handmade Brooches',
  'hair-accessories': 'Hair Accessories',
  'handmade-gifts': 'Personalized Gifts',
  'personalized-gifts': 'Personalized Gifts',
  'decorative-items': 'Handmade Decorative Items',
}

export default function ShopPage() {
  const { slug } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()

  const initialQuery = searchParams.get('q') || ''
  const [searchTerm, setSearchTerm] = useState(initialQuery)
  const [selectedCategory, setSelectedCategory] = useState(
    slug ? COLLECTION_MAP[slug] || 'All' : 'All'
  )
  const [priceRange, setPriceRange] = useState('all')
  const [sortBy, setSortBy] = useState('featured')

  useEffect(() => {
    setSelectedCategory(slug ? COLLECTION_MAP[slug] || 'All' : 'All')
  }, [slug])

  useEffect(() => {
    setSearchTerm(searchParams.get('q') || '')
  }, [searchParams])

  const filteredProducts = useMemo(() => {
    let list = [...products]

    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory)
    }

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
      )
    }

    if (priceRange === 'under-500') {
      list = list.filter((p) => getEffectivePrice(p) < 500)
    } else if (priceRange === '500-1000') {
      list = list.filter((p) => {
        const price = getEffectivePrice(p)
        return price >= 500 && price <= 1000
      })
    } else if (priceRange === 'above-1000') {
      list = list.filter((p) => getEffectivePrice(p) > 1000)
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b))
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a))
    } else if (sortBy === 'newest') {
      list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival))
    }

    return list
  }, [selectedCategory, searchTerm, priceRange, sortBy])

  const clearFilters = () => {
    setSelectedCategory('All')
    setSearchTerm('')
    setPriceRange('all')
    setSortBy('featured')
    if (searchParams.has('q')) {
      setSearchParams({})
    }
  }

  return (
    <div className="bg-cream-50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-beige-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blush-600">
            TUSHNIA Boutique
          </p>
          <h1 className="mt-1 font-serif text-4xl font-bold text-ink-900">
            {selectedCategory === 'All'
              ? 'All Handmade Creations'
              : selectedCategory}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-500">
            Browse everlasting pipe cleaner flowers, wrapped bouquets, delicate
            brooches, and personalized handmade gifts crafted in India.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="mt-8 space-y-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-md">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by product name, flower, or SKU..."
                className="w-full rounded-xl border border-beige-200 bg-white py-2.5 pl-10 pr-4 text-sm text-ink-900 focus:border-blush-400 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-xs text-ink-500">
                <SlidersHorizontal className="h-4 w-4" />
                <span>Price:</span>
              </div>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="rounded-xl border border-beige-200 bg-white px-3 py-2 text-xs font-medium text-ink-900 focus:border-blush-400 focus:outline-none"
              >
                <option value="all">All Prices</option>
                <option value="under-500">Under ₹500</option>
                <option value="500-1000">₹500 – ₹1,000</option>
                <option value="above-1000">Above ₹1,000</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-xl border border-beige-200 bg-white px-3 py-2 text-xs font-medium text-ink-900 focus:border-blush-400 focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="newest">Sort: Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                selectedCategory === 'All'
                  ? 'bg-ink-900 text-white'
                  : 'border border-beige-200 bg-white text-ink-700 hover:border-blush-300'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.name)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === cat.name
                    ? 'bg-ink-900 text-white'
                    : 'border border-beige-200 bg-white text-ink-700 hover:border-blush-300'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-xs text-ink-500">
          Showing <strong>{filteredProducts.length}</strong> handmade{' '}
          {filteredProducts.length === 1 ? 'creation' : 'creations'}
        </p>

        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-beige-200 bg-white p-12 text-center">
            <p className="font-serif text-2xl font-semibold text-ink-900">
              No matching creations found
            </p>
            <p className="mt-2 text-sm text-ink-500">
              Try adjusting your search or clearing the active filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-ink-900 px-6 py-2.5 text-xs font-semibold text-white hover:bg-blush-600"
            >
              <X className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
