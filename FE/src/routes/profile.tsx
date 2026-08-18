import { useState, useEffect, useCallback } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Package, XCircle, ChevronRight } from 'lucide-react'
import ConfirmModal from '@/components/ConfirmModal'
import { API_BASE } from '@/lib/config'

const BRAND_RED = '#C0392B'

interface Order {
  id: string; orderCode: string; status: string; totalAmount: number; shippingAddress: string
  recipientName: string; recipientPhone: string; note: string; paymentMethod: string
  createdAt: string; items: { productName: string; comboName?: string; quantity: number; unitPrice: number }[]
}

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  PENDING: { label: 'Chờ xử lý', color: 'bg-yellow-50 text-yellow-700' },
  CONFIRMED: { label: 'Đã xác nhận', color: 'bg-blue-50 text-blue-700' },
  SHIPPING: { label: 'Đang giao', color: 'bg-purple-50 text-purple-700' },
  DELIVERED: { label: 'Đã giao', color: 'bg-green-50 text-green-700' },
  CANCELLED: { label: 'Đã huỷ', color: 'bg-red-50 text-red-600' },
}

const PAYMENT_METHOD_LABELS: Record<string, string> = {
  BANK_TRANSFER: 'Chuyển khoản ngân hàng',
  CASH: 'Tiền mặt',
  COD: 'Thanh toán khi nhận hàng',
}

function authHeader() {
  const token = localStorage.getItem('token')
  return { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }
}

export default function ProfilePage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [msg, setMsg] = useState({ text: '', type: '' })
  const navigate = useNavigate()

  const userName = localStorage.getItem('userName') || 'Khách'

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      navigate('/login')
    }
  }, [navigate])

  const fetchOrders = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/orders`, { headers: authHeader() })
      const data = await res.json()
      setOrders(Array.isArray(data?.data) ? data.data : (data?.data?.content || []))
    } catch { setMsg({ text: 'Lỗi tải đơn hàng', type: 'error' }) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchOrders() }, [fetchOrders])


  return (
    <main className="flex-1" style={{ backgroundColor: '#FFF8F0' }}>
      {/* Page Header with Breadcrumb */}
      <div style={{ backgroundColor: 'rgba(240,233,222,0.4)' }}>
        <div className="mx-auto max-w-5xl px-5 md:px-8 pt-28 pb-8">
          <nav className="flex items-center gap-1.5 text-xs uppercase tracking-widest mb-6" style={{ color: 'rgba(26,21,16,0.5)' }}>
            <Link to="/" className="hover:opacity-70 transition-opacity">Trang chủ</Link>
            <ChevronRight className="size-3" />
            <span style={{ color: BRAND_RED }}>Đơn hàng của bạn</span>
          </nav>
          <div>
            <h1 className="font-display text-4xl font-semibold mb-2">Đơn hàng Của Bạn</h1>
            <p className="text-sm" style={{ color: 'rgba(26,21,16,0.7)' }}>Xin chào, {userName}! Quản lý các đơn hàng bạn đã đặt tại đây.</p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-5 md:px-8 py-12">
        <div className="bg-card rounded-3xl border shadow-sm p-6 md:p-10" style={{ borderColor: 'var(--border)' }}>
          <div className="flex flex-col mb-6">
            <div className="flex items-center gap-3 mb-2">
              <Package className="size-6" style={{ color: BRAND_RED }} />
              <h2 className="font-display text-2xl font-medium">Lịch Sử Đơn Hàng</h2>
            </div>
            <p className="text-sm" style={{ color: 'rgba(26,21,16,0.7)' }}>
               Nhấp vào đơn hàng để xem chi tiết và theo dõi tiến trình giao hàng.
            </p>
          </div>

          {msg.text && (
            <div className={`mb-6 rounded-xl px-4 py-3 text-sm font-medium ${msg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
              {msg.text}
            </div>
          )}

          {loading ? (
            <p className="text-center py-10 text-muted-foreground">Đang tải dữ liệu...</p>
          ) : orders.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center size-20 rounded-full bg-secondary mb-4">
                <Package className="size-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground text-lg">Bạn chưa có đơn hàng nào.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {orders.map(o => {
                const status = STATUS_LABELS[o.status] || { label: o.status, color: 'bg-gray-100 text-gray-600' }
                return (
                  <div key={o.id} className="rounded-2xl border overflow-hidden hover:border-gray-300 transition-colors" style={{ borderColor: 'var(--border)' }}>
                    {/* ── Header row ── */}
                    <div
                      className="flex flex-col md:flex-row md:items-center justify-between px-5 py-5 cursor-pointer hover:bg-secondary/30 transition gap-4 group"
                      onClick={() => navigate(`/order/details/${o.id}`)}
                    >
                      <div className="flex items-center gap-4 min-w-0 flex-1">
                        <div className="bg-secondary/50 rounded-xl size-12 flex items-center justify-center shrink-0">
                          <Package className="size-6 text-muted-foreground" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <p className="text-sm font-semibold mb-1 truncate">Mã ĐH: {o.orderCode || o.id.substring(0, 8).toUpperCase()}</p>
                          <div className="flex items-center gap-2">
                            <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${status.color}`}>{status.label}</span>
                            <span className="text-xs text-muted-foreground hidden sm:inline-block">
                              • Đặt ngày {o.createdAt ? new Date(o.createdAt).toLocaleDateString('vi-VN') : '—'}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-end gap-5">
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground mb-0.5">Tổng tiền</p>
                          <p className="font-semibold text-base">{new Intl.NumberFormat('vi-VN').format(o.totalAmount)}₫</p>
                        </div>
                        <div className="size-8 rounded-full bg-secondary/0 group-hover:bg-secondary/80 flex items-center justify-center transition-colors">
                          <ChevronRight className="size-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>


      </div>
    </main>
  )
}