import { useState, useEffect, useCallback } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Package, XCircle, ChevronRight } from 'lucide-react'
import ConfirmModal from '@/components/ConfirmModal'

const BRAND_RED = '#C0392B'

interface Order {
  id: string; orderCode: string; status: string; totalAmount: number; shippingAddress: string
  recipientName: string; recipientPhone: string; note: string; paymentMethod: string
  createdAt: string; items: { productName: string; comboName?: string; quantity: number; unitPrice: number }[]
}

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  PENDING:    { label: 'Chờ xử lý',   color: 'bg-yellow-50 text-yellow-700' },
  CONFIRMED:  { label: 'Đã xác nhận', color: 'bg-blue-50 text-blue-700' },
  SHIPPING:   { label: 'Đang giao',   color: 'bg-purple-50 text-purple-700' },
  DELIVERED:  { label: 'Đã giao',     color: 'bg-green-50 text-green-700' },
  CANCELLED:  { label: 'Đã huỷ',      color: 'bg-red-50 text-red-600' },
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
  const [expanded, setExpanded] = useState<string | null>(null)
  const [msg, setMsg] = useState({ text: '', type: '' })
  const [showConfirmCancel, setShowConfirmCancel] = useState(false)
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null)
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
      const res = await fetch('/api/orders', { headers: authHeader() })
      const data = await res.json()
      setOrders(Array.isArray(data?.data) ? data.data : (data?.data?.content || []))
    } catch { setMsg({ text: 'Lỗi tải đơn hàng', type: 'error' }) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchOrders() }, [fetchOrders])

  const handleCancel = (id: string) => {
    setConfirmCancelId(id)
    setShowConfirmCancel(true)
  }

  const confirmCancel = async () => {
    if (!confirmCancelId) return
    try {
      const res = await fetch(`/api/orders/${confirmCancelId}/cancel`, { method: 'PATCH', headers: authHeader() })
      if (res.ok) { setMsg({ text: 'Đã huỷ đơn hàng thành công', type: 'success' }); fetchOrders() }
      else setMsg({ text: 'Huỷ thất bại. Đơn hàng có thể đã được xử lý.', type: 'error' })
    } catch { setMsg({ text: 'Lỗi kết nối', type: 'error' }) }
    finally { setShowConfirmCancel(false); setConfirmCancelId(null) }
  }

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
          <div className="flex items-center gap-3 mb-6">
            <Package className="size-6" style={{ color: BRAND_RED }} />
            <h2 className="font-display text-2xl font-medium">Lịch Sử Đơn Hàng</h2>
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
                      className="flex flex-col md:flex-row md:items-center justify-between px-5 py-4 cursor-pointer hover:bg-secondary/30 transition gap-3"
                      onClick={() => setExpanded(expanded === o.id ? null : o.id)}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${status.color}`}>{status.label}</span>
                        <p className="text-sm font-semibold">{o.orderCode || o.id.substring(0, 8).toUpperCase()}</p>
                      </div>
                      <div className="flex items-center gap-3">
                          <p className="font-semibold text-lg">{new Intl.NumberFormat('vi-VN').format(o.totalAmount)}₫</p>
                          {o.status === 'PENDING' && (
                            <button
                              onClick={e => { e.stopPropagation(); handleCancel(o.id) }}
                              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium bg-red-50 text-red-600 hover:bg-red-100 transition border border-red-100"
                            >
                              <XCircle className="size-3.5" /> Huỷ Đơn
                            </button>
                          )}
                        </div>
                    </div>

                    {/* ── Expanded detail ── */}
                    {expanded === o.id && (
                      <div className="border-t px-5 py-5 bg-secondary/10" style={{ borderColor: 'var(--border)' }}>
                        <div className="flex flex-col md:flex-row gap-8">
                          {/* Thông tin đơn hàng */}
                          <div className="flex-1">
                            <h4 className="text-sm font-medium mb-3">Thông Tin Đơn Hàng</h4>
                            <div className="text-sm text-muted-foreground space-y-1.5">
                              <p><span className="font-medium text-foreground">Ngày đặt:</span> {o.createdAt ? new Date(o.createdAt).toLocaleString('vi-VN') : '—'}</p>
                              <p><span className="font-medium text-foreground">Người nhận:</span> {o.recipientName}</p>
                              <p><span className="font-medium text-foreground">Số điện thoại:</span> {o.recipientPhone}</p>
                              <p><span className="font-medium text-foreground">Địa chỉ:</span> {o.shippingAddress}</p>
                              <p><span className="font-medium text-foreground">Thanh toán:</span> {PAYMENT_METHOD_LABELS[o.paymentMethod] || o.paymentMethod}</p>
                              {o.note && (
                                <p><span className="font-medium text-foreground">Ghi chú:</span> {o.note}</p>
                              )}
                            </div>
                          </div>
                          {/* Danh sách sản phẩm */}
                          <div className="flex-[2]">
                            <h4 className="text-sm font-medium mb-3">Sản Phẩm</h4>
                            <div className="bg-background rounded-xl border p-4 space-y-3" style={{ borderColor: 'var(--border)' }}>
                              {o.items?.map((item, idx) => (
                                <div key={idx} className="flex justify-between items-center text-sm">
                                  <div className="flex items-center gap-3">
                                    <div className="bg-secondary rounded-lg size-10 flex items-center justify-center shrink-0">
                                      <Package className="size-5 text-muted-foreground" />
                                    </div>
                                    <div>
                                      <p className="font-medium truncate max-w-[200px] sm:max-w-xs">{item.productName || item.comboName}</p>
                                      <p className="text-muted-foreground text-xs">Số lượng: {item.quantity}</p>
                                    </div>
                                  </div>
                                  <p className="font-medium">{new Intl.NumberFormat('vi-VN').format(item.unitPrice * item.quantity)}₫</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <ConfirmModal
          isOpen={showConfirmCancel}
          title="Huỷ đơn hàng"
          message="Bạn có chắc chắn muốn huỷ đơn hàng này? Hành động này không thể hoàn tác."
          confirmText="Huỷ"
          cancelText="Không"
          isDangerous={true}
          onConfirm={confirmCancel}
          onCancel={() => { setShowConfirmCancel(false); setConfirmCancelId(null) }}
        />
      </div>
    </main>
  )
}