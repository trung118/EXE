import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Package, ChevronRight, ClipboardList, CheckCircle, Truck, PackageCheck, XCircle, ArrowLeft } from 'lucide-react'
import ConfirmModal from '@/components/ConfirmModal'
import { API_BASE } from '@/lib/config'

const BRAND_RED = '#C0392B'

interface Order {
  id: string; orderCode: string; status: string; totalAmount: number; shippingAddress: string
  recipientName: string; recipientPhone: string; note: string; paymentMethod: string
  createdAt: string; paymentStatus: string; items: { productName: string; comboName?: string; quantity: number; unitPrice: number }[]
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

const STATUS_ORDER = ['PENDING', 'CONFIRMED', 'SHIPPING', 'DELIVERED']

function authHeader() {
  const token = localStorage.getItem('token')
  return { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }
}

export default function OrderDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [msg, setMsg] = useState({ text: '', type: '' })
  
  const [showConfirmCancel, setShowConfirmCancel] = useState(false)

  const fetchOrder = useCallback(async () => {
    if (!id) return
    setLoading(true)
    try {
      // First try fetching the specific order if the API supports it
      const res = await fetch(`${API_BASE}/api/orders/${id}`, { headers: authHeader() })
      if (res.ok) {
        const data = await res.json()
        setOrder(data?.data || data)
      } else {
        // Fallback: fetch all orders and find
        const listRes = await fetch(`${API_BASE}/api/orders`, { headers: authHeader() })
        const listData = await listRes.json()
        const orders = Array.isArray(listData?.data) ? listData.data : (listData?.data?.content || [])
        const found = orders.find((o: Order) => o.id === id)
        if (found) setOrder(found)
        else setMsg({ text: 'Không tìm thấy đơn hàng', type: 'error' })
      }
    } catch {
      setMsg({ text: 'Lỗi tải đơn hàng', type: 'error' })
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      navigate('/login')
      return
    }
    fetchOrder()
  }, [navigate, fetchOrder])

  const confirmCancel = async () => {
    if (!id) return
    try {
      const res = await fetch(`${API_BASE}/api/orders/${id}/cancel`, { method: 'PATCH', headers: authHeader() })
      if (res.ok) {
        setMsg({ text: 'Đã huỷ đơn hàng thành công', type: 'success' })
        fetchOrder()
      } else {
        setMsg({ text: 'Huỷ thất bại. Đơn hàng có thể đã được xử lý.', type: 'error' })
      }
    } catch {
      setMsg({ text: 'Lỗi kết nối', type: 'error' })
    } finally {
      setShowConfirmCancel(false)
    }
  }

  if (loading) {
    return (
      <main className="flex-1" style={{ backgroundColor: '#FFF8F0' }}>
        <div className="mx-auto max-w-4xl px-5 py-24 text-center text-muted-foreground">
          Đang tải dữ liệu...
        </div>
      </main>
    )
  }

  if (!order) {
    return (
      <main className="flex-1" style={{ backgroundColor: '#FFF8F0' }}>
        <div className="mx-auto max-w-4xl px-5 py-24 text-center">
          <p className="text-muted-foreground mb-4">{msg.text || 'Không tìm thấy đơn hàng'}</p>
          <Link to="/order" className="inline-flex items-center gap-2 text-sm font-medium hover:underline" style={{ color: BRAND_RED }}>
            <ArrowLeft className="size-4" /> Quay lại danh sách đơn hàng
          </Link>
        </div>
      </main>
    )
  }

  const currentStatusIndex = STATUS_ORDER.indexOf(order.status)
  const isCancelled = order.status === 'CANCELLED'

  return (
    <main className="flex-1 pb-16" style={{ backgroundColor: '#FFF8F0' }}>
      {/* Header */}
      <div style={{ backgroundColor: 'rgba(240,233,222,0.4)' }}>
        <div className="mx-auto max-w-4xl px-5 md:px-8 pt-28 pb-8">
          <nav className="flex items-center gap-1.5 text-xs uppercase tracking-widest mb-6" style={{ color: 'rgba(26,21,16,0.5)' }}>
            <Link to="/" className="hover:opacity-70 transition-opacity">Trang chủ</Link>
            <ChevronRight className="size-3" />
            <Link to="/order" className="hover:opacity-70 transition-opacity">Đơn hàng của bạn</Link>
            <ChevronRight className="size-3" />
            <span style={{ color: BRAND_RED }}>Chi tiết đơn hàng</span>
          </nav>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-semibold mb-2">Chi Tiết Đơn Hàng</h1>
              <p className="text-sm" style={{ color: 'rgba(26,21,16,0.7)' }}>
                Mã đơn hàng: <strong className="text-foreground">{order.orderCode || order.id.substring(0, 8).toUpperCase()}</strong>
              </p>
            </div>
            {order.status === 'PENDING' && order.paymentStatus !== 'PAID' &&(
              <button
                onClick={() => setShowConfirmCancel(true)}
                className="flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium bg-red-50 text-red-600 hover:bg-red-100 transition border border-red-100"
              >
                <XCircle className="size-4" /> Huỷ Đơn Hàng
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-5 md:px-8 py-8 space-y-8">
        {msg.text && (
          <div className={`rounded-xl px-4 py-3 text-sm font-medium ${msg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
            {msg.text}
          </div>
        )}

        {/* Status Tracker */}
        <div className="bg-card rounded-3xl border shadow-sm p-6 md:p-10" style={{ borderColor: 'var(--border)' }}>
          <h2 className="text-lg font-semibold mb-8">Trạng Thái Đơn Hàng</h2>
          
          {isCancelled ? (
            <div className="flex flex-col items-center justify-center text-red-600 py-6">
              <XCircle className="size-16 mb-4 opacity-80" />
              <h3 className="text-xl font-medium">Đơn hàng đã huỷ</h3>
              <p className="text-sm mt-2 text-muted-foreground text-center">Đơn hàng này đã được huỷ và sẽ không được giao.</p>
            </div>
          ) : (
            <div className="relative">
              {/* Progress Line */}
              <div className="absolute top-6 left-0 right-0 h-1 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full transition-all duration-1000 ease-in-out" 
                  style={{ 
                    width: `${(currentStatusIndex / (STATUS_ORDER.length - 1)) * 100}%`,
                    backgroundColor: BRAND_RED 
                  }} 
                />
              </div>

              {/* Status Points */}
              <div className="relative flex justify-between">
                {[
                  { id: 'PENDING', label: 'Chờ xử lý', icon: ClipboardList },
                  { id: 'CONFIRMED', label: 'Đã xác nhận', icon: CheckCircle },
                  { id: 'SHIPPING', label: 'Đang giao', icon: Truck },
                  { id: 'DELIVERED', label: 'Đã giao', icon: PackageCheck },
                ].map((step, index) => {
                  const isCompleted = currentStatusIndex >= index
                  const isCurrent = currentStatusIndex === index
                  const Icon = step.icon
                  return (
                    <div key={step.id} className="flex flex-col items-center w-1/4">
                      <div 
                        className={`size-12 rounded-full flex items-center justify-center mb-3 transition-colors duration-500 z-10 border-4 border-card
                          ${isCompleted ? 'text-white' : 'bg-secondary text-muted-foreground'}
                        `}
                        style={{ backgroundColor: isCompleted ? BRAND_RED : undefined }}
                      >
                        <Icon className="size-5" />
                      </div>
                      <p className={`text-xs md:text-sm text-center font-medium ${isCurrent ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {step.label}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Order Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1 space-y-8">
            <div className="bg-card rounded-3xl border shadow-sm p-6" style={{ borderColor: 'var(--border)' }}>
              <h3 className="font-semibold mb-4 text-base">Thông Tin Giao Hàng</h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p><span className="text-foreground font-medium block mb-0.5">Người nhận:</span> {order.recipientName}</p>
                <p><span className="text-foreground font-medium block mb-0.5">Số điện thoại:</span> {order.recipientPhone}</p>
                <p><span className="text-foreground font-medium block mb-0.5">Địa chỉ:</span> {order.shippingAddress}</p>
              </div>
            </div>

            <div className="bg-card rounded-3xl border shadow-sm p-6" style={{ borderColor: 'var(--border)' }}>
              <h3 className="font-semibold mb-4 text-base">Thông Tin Thanh Toán</h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p><span className="text-foreground font-medium block mb-0.5">Ngày đặt:</span> {order.createdAt ? new Date(order.createdAt).toLocaleString('vi-VN') : '—'}</p>
                <p><span className="text-foreground font-medium block mb-0.5">Phương thức:</span> {PAYMENT_METHOD_LABELS[order.paymentMethod] || order.paymentMethod}</p>
                {order.note && (
                  <p><span className="text-foreground font-medium block mb-0.5">Ghi chú:</span> {order.note}</p>
                )}
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="bg-card rounded-3xl border shadow-sm p-6" style={{ borderColor: 'var(--border)' }}>
              <h3 className="font-semibold mb-6 text-base">Sản Phẩm Đã Đặt</h3>
              <div className="space-y-4">
                {order.items?.map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-center border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: 'var(--border)' }}>
                    <div className="bg-secondary/50 rounded-xl size-16 flex items-center justify-center shrink-0">
                      <Package className="size-8 text-muted-foreground/50" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-base truncate">{item.productName || item.comboName}</p>
                      <p className="text-muted-foreground text-sm mt-0.5">
                        {new Intl.NumberFormat('vi-VN').format(item.unitPrice)}₫ x {item.quantity}
                      </p>
                    </div>
                    <p className="font-semibold text-right shrink-0">
                      {new Intl.NumberFormat('vi-VN').format(item.unitPrice * item.quantity)}₫
                    </p>
                  </div>
                ))}
              </div>
              
              <div className="border-t mt-6 pt-6" style={{ borderColor: 'var(--border)' }}>
                <div className="flex justify-between items-center text-lg">
                  <span className="font-medium">Tổng Tiền:</span>
                  <span className="font-semibold" style={{ color: BRAND_RED }}>
                    {new Intl.NumberFormat('vi-VN').format(order.totalAmount)}₫
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={showConfirmCancel}
        title="Huỷ đơn hàng"
        message="Bạn có chắc chắn muốn huỷ đơn hàng này? Hành động này không thể hoàn tác."
        confirmText="Huỷ Đơn"
        cancelText="Không"
        isDangerous={true}
        onConfirm={confirmCancel}
        onCancel={() => setShowConfirmCancel(false)}
      />
    </main>
  )
}
