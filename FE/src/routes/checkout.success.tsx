import { Link, useLocation } from 'react-router-dom'
import { CheckCircle2, ArrowRight, Package, ChevronRight, Copy, Check } from 'lucide-react'
import { useState } from 'react'

const BRAND_RED = '#C0392B'

const PAYMENT_METHOD_LABELS: Record<string, string> = {
  BANK_TRANSFER: 'Chuyển khoản ngân hàng',
  CASH: 'Tiền mặt',
  COD: 'Thanh toán khi nhận hàng',
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button
      type="button"
      onClick={handleCopy}
      className="ml-2 p-1 rounded-md hover:bg-secondary transition-colors"
      title="Sao chép"
    >
      {copied ? <Check className="size-3.5 text-green-600" /> : <Copy className="size-3.5 text-muted-foreground" />}
    </button>
  )
}

export default function CheckoutSuccessPage() {
  const location = useLocation()
  const order = location.state?.order

  return (
    <main className="flex-1" style={{ backgroundColor: '#FFF8F0' }}>
      {/* Page Header with Breadcrumb */}
      <div style={{ backgroundColor: 'rgba(240,233,222,0.4)' }}>
        <div className="mx-auto max-w-7xl px-5 md:px-8 pt-28 pb-8">
          <nav className="flex items-center gap-1.5 text-xs uppercase tracking-widest mb-6" style={{ color: 'rgba(26,21,16,0.5)' }}>
            <Link to="/" className="hover:opacity-70 transition-opacity">Trang chủ</Link>
            <ChevronRight className="size-3" />
            <span style={{ color: BRAND_RED }}>Đặt hàng thành công</span>
          </nav>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center px-5 pb-24 pt-8 min-h-[60vh]">
        <div className="w-full max-w-5xl bg-card rounded-3xl border shadow-sm p-6 md:p-10" style={{ borderColor: 'var(--border)' }}>
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center size-20 rounded-full bg-green-50 mb-6 shadow-sm">
              <CheckCircle2 className="size-10 text-green-600" />
            </div>
            <h1 className="font-display text-3xl font-semibold mb-3">Đã tiếp nhận đơn – Đang chờ xác nhận thanh toán</h1>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md mx-auto">
              Cảm ơn bạn đã tin tưởng và mua sắm tại D'Hương.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md mx-auto">
              Đơn hàng của bạn đã được ghi nhận và đang chờ xác nhận thanh toán.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md mx-auto">
              Sau khi D'Hương nhận được tiền, chúng tôi sẽ gửi email xác nhận đơn hàng thành công đến bạn.
            </p>
          </div>

          {order && (
            <div className="flex flex-col md:flex-row gap-6 mb-8">
              {/* Order Info */}
              <div className="flex-1 bg-secondary/30 rounded-2xl p-5 md:p-6 border" style={{ borderColor: 'var(--border)' }}>
                <h3 className="font-medium mb-4 flex items-center gap-2">
                  <Package className="size-4" style={{ color: BRAND_RED }} /> 
                  Thông Tin Đơn Hàng
                </h3>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                    <span className="text-muted-foreground">Mã đơn hàng</span>
                    <div className="flex items-center font-bold tracking-wider">
                      {order.orderCode || order.id?.substring(0, 8).toUpperCase()}
                      <CopyButton text={order.orderCode || order.id || ''} />
                    </div>
                  </div>
                  <div className="flex justify-between items-center border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                    <span className="text-muted-foreground">Tổng tiền</span>
                    <span className="font-bold text-base" style={{ color: BRAND_RED }}>
                      {new Intl.NumberFormat('vi-VN').format(order.totalAmount)}₫
                    </span>
                  </div>
                  <div className="flex justify-between items-center border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                    <span className="text-muted-foreground">Thanh toán</span>
                    <span className="font-medium text-right ml-4">
                      {PAYMENT_METHOD_LABELS[order.paymentMethod] || order.paymentMethod}
                    </span>
                  </div>
                  <div className="flex justify-between items-center border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                    <span className="text-muted-foreground whitespace-nowrap">Người nhận</span>
                    <span className="font-medium text-right ml-4">{order.recipientName} - {order.recipientPhone}</span>
                  </div>
                  <div className="flex justify-between items-start pt-1">
                    <span className="text-muted-foreground whitespace-nowrap mr-4">Địa chỉ giao</span>
                    <span className="font-medium text-right leading-relaxed">{order.shippingAddress}</span>
                  </div>
                </div>
              </div>

              {/* Products List */}
              {order.items && order.items.length > 0 && (
                <div className="flex-1 bg-background rounded-2xl p-5 md:p-6 border" style={{ borderColor: 'var(--border)' }}>
                  <h3 className="font-medium mb-4 flex items-center gap-2">
                    🛍️ Sản Phẩm Đã Đặt
                  </h3>
                  
                  <div className="space-y-4 max-h-[250px] overflow-y-auto pr-2">
                    {order.items.map((item: any, idx: number) => (
                      <div key={idx} className="flex justify-between items-center text-sm">
                        <div className="flex items-center gap-3">
                          <div className="bg-secondary rounded-lg size-12 flex items-center justify-center shrink-0 border" style={{ borderColor: 'var(--border)' }}>
                            <Package className="size-5 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="font-medium truncate max-w-[150px] sm:max-w-[200px]">{item.productName || item.comboName}</p>
                            <p className="text-muted-foreground text-xs mt-0.5">Số lượng: {item.quantity}</p>
                          </div>
                        </div>
                        <p className="font-medium">{new Intl.NumberFormat('vi-VN').format(item.unitPrice * item.quantity)}₫</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/order"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition border hover:bg-secondary"
              style={{ borderColor: 'var(--border)', color: 'var(--foreground)' }}
            >
              <Package className="size-4" /> Xem lịch sử đơn hàng
            </Link>
            <Link
              to="/shop"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition hover:opacity-90"
              style={{ backgroundColor: 'var(--foreground)', color: 'var(--background)' }}
            >
              Tiếp tục mua sắm <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}