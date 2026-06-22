import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { LogIn, X } from 'lucide-react'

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

function authHeader() {
  const token = localStorage.getItem('token')
  return { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [total, setTotal] = useState(0)
  const [count, setCount] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const navigate = useNavigate()

  const handleAuthConfirm = useCallback(() => {
    setShowAuthModal(false)
    navigate('/login')
  }, [navigate])

  const checkAuth = useCallback(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      setShowAuthModal(true)
      return false
    }
    return true
  }, [])

  const fetchCart = useCallback(async () => {
    const token = localStorage.getItem('token')
    if (!token) return
    setLoading(true)
    try {
      const res = await fetch('/api/cart', { headers: authHeader() })
      if (res.ok) {
        const data = await res.json()
        const cart = data.data
        setItems(cart?.items || [])
        setTotal(cart?.totalAmount || 0)
        setCount(cart?.totalItems || 0)
      } else if (res.status === 401 || res.status === 403) {
        // Token might be expired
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
    }
  }, [])

  useEffect(() => {
    fetchCart()
  }, [fetchCart])

  const addItem = useCallback(async (id: string, quantity: number = 1, isCombo: boolean = false) => {
    if (!checkAuth()) return
    setLoading(true)
    try {
      const body = isCombo ? { comboId: id, quantity } : { productId: id, quantity }
      const res = await fetch('/api/cart/items', {
        method: 'POST',
        headers: authHeader(),
        body: JSON.stringify(body)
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
  }, [checkAuth, fetchCart])

  const removeItem = useCallback(async (itemId: string) => {
    if (!checkAuth()) return
    setLoading(true)
    try {
      const res = await fetch(`/api/cart/items/${itemId}`, {
        method: 'DELETE',
        headers: authHeader()
      })
      if (res.ok) {
        await fetchCart()
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [checkAuth, fetchCart])

  const updateQuantity = useCallback(async (itemId: string, quantity: number) => {
    if (!checkAuth()) return
    if (quantity <= 0) {
      await removeItem(itemId)
      return
    }
    setLoading(true)
    try {
      const res = await fetch(`/api/cart/items/${itemId}?quantity=${quantity}`, {
        method: 'PATCH',
        headers: authHeader()
      })
      if (res.ok) {
        await fetchCart()
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [checkAuth, fetchCart, removeItem])

  const clearCart = useCallback(async () => {
    if (!checkAuth()) return
    setLoading(true)
    try {
      const res = await fetch('/api/cart', {
        method: 'DELETE',
        headers: authHeader()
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
  }, [checkAuth])

  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  return (
    <>
      <CartContext.Provider value={{
        items, isOpen, total, count, loading,
        fetchCart, addItem, removeItem, updateQuantity,
        openCart, closeCart, clearCart,
      }}>
        {children}
      </CartContext.Provider>

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowAuthModal(false)}
          />

          {/* Modal */}
          <div
            className="relative bg-card rounded-3xl border shadow-lg p-8 max-w-md w-full animate-in fade-in zoom-in-95 duration-200"
            style={{ borderColor: 'var(--border)' }}
            onClick={e => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-6 right-6 p-1 rounded-lg hover:bg-secondary transition-colors"
              aria-label="Đóng"
            >
              <X className="size-5 text-muted-foreground" />
            </button>

            {/* Content */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center justify-center size-16 rounded-full" style={{ background: 'rgba(200,169,126,0.15)' }}>
                <LogIn className="size-8" style={{ color: 'var(--accent)' }} />
              </div>

              <div className="text-center">
                <h2 className="font-display text-2xl font-semibold mb-2">Yêu Cầu Đăng Nhập</h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Bạn cần đăng nhập để sử dụng giỏ hàng và tiếp tục mua sắm.
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 mt-8">
              <button
                onClick={() => setShowAuthModal(false)}
                className="flex-1 rounded-full py-3 text-sm font-semibold transition border hover:bg-secondary"
                style={{
                  borderColor: 'var(--border)',
                  color: 'var(--foreground)'
                }}
              >
                Hủy
              </button>
              <button
                onClick={handleAuthConfirm}
                className="flex-1 rounded-full py-3 text-sm font-semibold transition flex items-center justify-center gap-2 hover:opacity-90"
                style={{
                  backgroundColor: 'var(--foreground)',
                  color: 'var(--background)'
                }}
              >
                <LogIn className="size-4" />
                Đăng Nhập
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
