import { X, Minus, Plus, ShoppingBag, Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '@/store/cart'

const BRAND_RED = '#B5281C'
const HEADER_BG = '#F0E6D8'

export default function CartDrawer() {
  const { items, isOpen, total, count, closeCart, removeItem, updateQuantity, loading } = useCart()

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('vi-VN').format(price) + '₫'

  return (
    <>
      {/* Overlay */}
      <div
        onClick={closeCart}
        className="fixed inset-0 z-50 transition-opacity duration-300"
        style={{
          backgroundColor: 'rgba(0,0,0,0.35)',
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'all' : 'none',
        }}
      />

      {/* Drawer */}
      <aside
        className="fixed right-0 top-0 z-50 flex h-full w-full flex-col shadow-2xl transition-transform duration-300"
        style={{
          maxWidth: '28rem',
          backgroundColor: '#FFFAF6',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: `1px solid #e8d8c8`, backgroundColor: HEADER_BG }}
        >
          <div className="flex items-center gap-3">
            <h3
              className="text-base font-normal tracking-widest uppercase"
              style={{ color: BRAND_RED }}
            >
              Giỏ Hàng ({count})
            </h3>
            {loading && <Loader2 className="size-4 animate-spin" style={{ color: BRAND_RED }} />}
          </div>
          <button
            onClick={closeCart}
            className="p-1 transition-opacity hover:opacity-60"
            style={{ color: BRAND_RED }}
            aria-label="Đóng"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="size-12 mb-4 opacity-30" style={{ color: BRAND_RED }} />
              <p className="text-sm uppercase tracking-widest mb-2" style={{ color: BRAND_RED }}>
                Giỏ hàng trống
              </p>
              <Link
                to="/shop"
                onClick={closeCart}
                className="mt-6 inline-block px-8 py-3 text-xs font-bold uppercase tracking-widest transition-opacity hover:opacity-80"
                style={{ backgroundColor: BRAND_RED, color: '#fff' }}
              >
                Mua Sắm Ngay
              </Link>
            </div>
          ) : (
            <ul className={`space-y-6 transition-opacity ${loading ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
              {items.map((item) => {
                const name = item.productName || item.comboName || 'Sản phẩm'
                const imageUrl = item.productImageUrl || item.comboImageUrl || ''
                return (
                  <li key={item.id} className="flex gap-4">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={name}
                        className="w-24 h-24 object-cover flex-shrink-0"
                        style={{ backgroundColor: '#f5ede4' }}
                      />
                    ) : (
                      <div
                        className="w-24 h-24 flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: '#f5ede4' }}
                      >
                        <ShoppingBag className="size-6 opacity-40" style={{ color: BRAND_RED }} />
                      </div>
                    )}
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4
                            className="font-normal text-sm leading-tight uppercase tracking-wide"
                            style={{ color: '#2a1a14' }}
                          >
                            {name}
                          </h4>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="transition-opacity hover:opacity-60"
                            style={{ color: BRAND_RED }}
                            aria-label="Xóa"
                            disabled={loading}
                          >
                            <X className="size-4" />
                          </button>
                        </div>
                        <p className="text-sm mt-1" style={{ color: BRAND_RED }}>
                          {formatPrice(item.unitPrice)}
                        </p>
                      </div>

                      {/* Quantity control */}
                      <div className="flex items-center gap-4 mt-4">
                        <div
                          className="flex items-center"
                          style={{ border: `1px solid #d4b8a8` }}
                        >
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 transition-opacity hover:opacity-60"
                            style={{ color: BRAND_RED }}
                            disabled={loading}
                          >
                            <Minus className="size-3" />
                          </button>
                          <span
                            className="text-xs font-medium w-6 text-center"
                            style={{ color: '#2a1a14' }}
                          >
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 transition-opacity hover:opacity-60"
                            style={{ color: BRAND_RED }}
                            disabled={loading}
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div
            className="px-6 py-6"
            style={{ borderTop: `1px solid #e8d8c8`, backgroundColor: HEADER_BG }}
          >
            <div className="flex items-center justify-between mb-4">
              <span
                className="text-xs uppercase tracking-widest font-semibold"
                style={{ color: '#7a4a3a' }}
              >
                Tổng Cộng
              </span>
              <span
                className="text-xl font-normal"
                style={{ color: BRAND_RED }}
              >
                {formatPrice(total)}
              </span>
            </div>
            <p
              className="text-xs mb-5 text-center"
              style={{ color: '#a07060' }}
            >
              Phí vận chuyển và mã giảm giá sẽ được áp dụng lúc thanh toán.
            </p>
            <Link
              to="/checkout"
              onClick={closeCart}
              className={`block w-full py-4 text-center text-xs font-bold uppercase tracking-widest transition-opacity ${loading ? 'opacity-50 pointer-events-none' : 'hover:opacity-85'}`}
              style={{ backgroundColor: BRAND_RED, color: '#fff' }}
            >
              Thanh Toán Ngay
            </Link>
          </div>
        )}
      </aside>
    </>
  )
}
