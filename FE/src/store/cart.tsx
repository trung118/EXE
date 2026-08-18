import { createContext, useContext, useState, useCallback, useEffect, useRef, type ReactNode } from 'react'
import { toast } from 'sonner'
import { API_BASE } from "@/lib/config.ts";

export interface CartItem {
  id: string
  productId: string
  productName: string
  productImageUrl: string
  comboId?: string
  comboName?: string
  comboImageUrl?: string
  quantity: number
  unitPrice: number
  subtotal: number
}

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  total: number
  count: number
  loading: boolean
  fetchCart: () => Promise<void>
  addItem: (id: string, quantity?: number, isCombo?: boolean) => Promise<void>
  removeItem: (itemId: string) => Promise<void>
  updateQuantity: (itemId: string, quantity: number) => Promise<void>
  openCart: () => void
  closeCart: () => void
  clearCart: () => Promise<void>
}

const CartContext = createContext<CartStore | null>(null)

function cartHeaders() {
  const token = localStorage.getItem('token')
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [total, setTotal] = useState(0)
  const [count, setCount] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const fetchingRef = useRef(false)

  const fetchCart = useCallback(async () => {
    // No token guard — guests should also load their cart via cookie.
    // Guard against concurrent calls (e.g. double-mount in StrictMode or
    // simultaneous triggers) that would race to create the same guest user.
    if (fetchingRef.current) return
    fetchingRef.current = true
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/cart`, {
        headers: cartHeaders(),
        credentials: 'include',
      })
      if (res.ok) {
        const data = await res.json()
        const cart = data.data
        setItems(cart?.items || [])
        setTotal(cart?.totalAmount || 0)
        setCount(cart?.totalItems || 0)
      } else if (res.status === 401) {
        // Only clear auth on 401 (token expired/invalid).
        // 403 means the request was rejected for another reason (e.g. the cart
        // endpoint got an unauthenticated hit before the token was stored) —
        // wiping the token here would log the user out right after login.
        localStorage.removeItem('token')
        localStorage.removeItem('userName')
        setItems([])
        setTotal(0)
        setCount(0)
      }
    } catch (err) {
      console.error('Error fetching cart:', err)
    } finally {
      setLoading(false)
      fetchingRef.current = false
    }
  }, [])

  useEffect(() => {
    fetchCart()
  }, [fetchCart])

  const addItem = useCallback(async (id: string, quantity: number = 1, isCombo: boolean = false) => {
    setLoading(true)
    try {
      const body = isCombo ? { comboId: id, quantity } : { productId: id, quantity }
      const res = await fetch(`${API_BASE}/api/cart/items`, {
        method: 'POST',
        headers: cartHeaders(),
        credentials: 'include',
        body: JSON.stringify(body),
      })
      if (res.ok) {
        await fetchCart()
        setIsOpen(true)
      } else {
        const err = await res.json().catch(() => ({}))
        toast.error(err.message || 'Lỗi thêm vào giỏ hàng')
      }
    } catch (err) {
      console.error(err)
      toast.error('Lỗi kết nối')
    } finally {
      setLoading(false)
    }
  }, [fetchCart])

  const removeItem = useCallback(async (itemId: string) => {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/cart/items/${itemId}`, {
        method: 'DELETE',
        headers: cartHeaders(),
        credentials: 'include',
      })
      if (res.ok) await fetchCart()
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [fetchCart])

  const updateQuantity = useCallback(async (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      await removeItem(itemId)
      return
    }
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/cart/items/${itemId}?quantity=${quantity}`, {
        method: 'PATCH',
        headers: cartHeaders(),
        credentials: 'include',
      })
      if (res.ok) await fetchCart()
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [fetchCart, removeItem])

  const clearCart = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/cart`, {
        method: 'DELETE',
        headers: cartHeaders(),
        credentials: 'include',
      })
      if (res.ok) {
        setItems([])
        setTotal(0)
        setCount(0)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [])

  return (
      <CartContext.Provider value={{
        items, isOpen, total, count, loading,
        fetchCart, addItem, removeItem, updateQuantity,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        clearCart,
      }}>
        {children}
      </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}