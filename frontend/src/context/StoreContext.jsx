import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { activeCoupons } from '../data/products'
import { storeConfig } from '../config/storeConfig'
import { getEffectivePrice } from '../utils/currency'

const StoreContext = createContext(null)

const CART_STORAGE_KEY = 'tushnia_cart_v1'
const WISHLIST_STORAGE_KEY = 'tushnia_wishlist_v1'

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [couponCode, setCouponCode] = useState('')
  const [toast, setToast] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
    } catch {
      // Ignore storage quota errors
    }
  }, [cart])

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist))
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist])

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() })
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2700 ? null : prev))
    }, 2800)
  }

  const addToCart = (
    product,
    {
      quantity = 1,
      selectedColor = product.colors?.[0] || '',
      selectedSize = product.sizes?.[0] || '',
      customNote = '',
    } = {}
  ) => {
    setCart((prev) => {
      const key = `${product.id}__${selectedColor}__${selectedSize}__${customNote}`
      const existing = prev.find((item) => item.key === key)
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? {
                ...item,
                quantity: Math.min(item.quantity + quantity, product.stock || 99),
              }
            : item
        )
      }
      return [
        ...prev,
        {
          key,
          product,
          quantity,
          selectedColor,
          selectedSize,
          customNote,
        },
      ]
    })
    showToast(`Added "${product.name}" to your bag`)
  }

  const removeFromCart = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key))
    showToast('Removed item from bag', 'info')
  }

  const updateQuantity = (key, newQty) => {
    if (newQty <= 0) {
      removeFromCart(key)
      return
    }
    setCart((prev) =>
      prev.map((item) =>
        item.key === key
          ? { ...item, quantity: Math.min(newQty, item.product.stock || 99) }
          : item
      )
    )
  }

  const clearCart = () => {
    setCart([])
    setCouponCode('')
  }

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id)
      if (exists) {
        showToast(`Removed "${product.name}" from wishlist`, 'info')
        return prev.filter((p) => p.id !== product.id)
      }
      showToast(`Saved "${product.name}" to wishlist`)
      return [...prev, product]
    })
  }

  const isWishlisted = (productId) =>
    wishlist.some((item) => item.id === productId)

  const applyCoupon = (code) => {
    const normalized = code.trim().toUpperCase()
    if (!normalized) {
      setCouponCode('')
      return { ok: false, message: 'Please enter a coupon code.' }
    }
    if (activeCoupons[normalized]) {
      setCouponCode(normalized)
      showToast(`Coupon ${normalized} applied!`)
      return {
        ok: true,
        message: `${activeCoupons[normalized].description} applied.`,
      }
    }
    return { ok: false, message: 'Invalid or expired coupon code.' }
  }

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + getEffectivePrice(item.product) * item.quantity,
        0
      ),
    [cart]
  )

  const discount = useMemo(() => {
    const coupon = activeCoupons[couponCode]
    if (!coupon || subtotal === 0) return 0
    return Math.round((subtotal * coupon.discountPercent) / 100)
  }, [couponCode, subtotal])

  const discountedSubtotal = Math.max(0, subtotal - discount)

  const shipping = useMemo(() => {
    if (cart.length === 0) return 0
    return discountedSubtotal >= storeConfig.freeShippingThreshold
      ? 0
      : storeConfig.flatShippingFee
  }, [cart.length, discountedSubtotal])

  const total = discountedSubtotal + shipping

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  )

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        couponCode,
        toast,
        cartCount,
        subtotal,
        discount,
        shipping,
        total,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        applyCoupon,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
