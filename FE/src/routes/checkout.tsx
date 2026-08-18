import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Package, Banknote, ShoppingBag, Copy, Check, X, ChevronRight } from 'lucide-react'
import { toast } from 'sonner'
import { useCart } from '@/store/cart'
import { API_BASE } from '@/lib/config'


const BRAND_RED = '#C0392B'

interface BankInfo {
  bankName: string
  accountNumber: string
  accountName: string
  qrImageUrl: string
  bankId: string
  dynamicQrUrl?: string
}

interface OrderResult {
  id: string
  totalAmount: number
  paymentMethod: string
  bankInfo?: BankInfo
}

function authHeader() {
  const token = localStorage.getItem('token')
  return { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }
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
      {copied
        ? <Check className="size-3.5 text-green-600" />
        : <Copy className="size-3.5 text-muted-foreground" />
      }
    </button>
  )
}

// ─── Bank Transfer Modal ──────────────────────────────────────────────────────
function BankTransferModal({
  totalAmount,
  bankInfo,
  recipientPhone,
  onConfirm,
  onClose,
  loading
}: {
  totalAmount: number
  bankInfo: BankInfo
  recipientPhone: string
  onConfirm: () => void
  onClose: () => void
  loading: boolean
}) {
  // Generate a reliable transfer content based on phone number to link it before order creation
  const transferContent = `DH${recipientPhone.replace(/[^a-zA-Z0-9]/g, '')}`
  const dynamicQrUrl = `https://img.vietqr.io/image/${bankInfo.bankId}-${bankInfo.accountNumber}-compact2.png?amount=${totalAmount}&addInfo=${transferContent}&accountName=${encodeURIComponent(bankInfo.accountName)}`

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4 py-8" onClick={onClose}>
      <div
        className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl relative"
        style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/5 transition-colors z-10"
        >
          <X className="size-5" />
        </button>
        {/* Header */}
        <div className="p-6 border-b" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--sage-soft)' }}>
          <h2 className="font-display text-xl font-semibold text-center">
            🏦 Thông Tin Chuyển Khoản
          </h2>
          <p className="text-sm text-center text-muted-foreground mt-1">
            Vui lòng chuyển khoản để hoàn tất đơn hàng
          </p>
        </div>

        <div className="p-6 space-y-6">
          {/* QR Code */}
          <div className="flex flex-col items-center bg-white rounded-2xl p-5 shadow-inner">
            <img
              src={dynamicQrUrl}
              alt="QR Chuyển khoản"
              className="w-52 h-52 object-contain rounded-xl"
            />
            <p className="text-xs text-center text-muted-foreground mt-3 font-medium">
              Quét mã QR để thanh toán nhanh
            </p>
          </div>

          {/* Bank details */}
          <div className="rounded-2xl border divide-y text-sm" style={{ borderColor: 'var(--border)' }}>
            <div className="flex justify-between items-center px-4 py-3">
              <span className="text-muted-foreground">Ngân hàng</span>
              <span className="font-semibold uppercase">{bankInfo.bankName}</span>
            </div>
            <div className="flex justify-between items-center px-4 py-3">
              <span className="text-muted-foreground">Số tài khoản</span>
              <div className="flex items-center font-bold tracking-wider">
                {bankInfo.accountNumber}
                <CopyButton text={bankInfo.accountNumber} />
              </div>
            </div>
            <div className="flex justify-between items-center px-4 py-3">
              <span className="text-muted-foreground">Chủ tài khoản</span>
              <span className="font-semibold uppercase">{bankInfo.accountName}</span>
            </div>
            <div className="flex justify-between items-center px-4 py-3">
              <span className="text-muted-foreground">Số tiền</span>
              <span className="font-bold text-base" style={{ color: 'var(--accent)' }}>
                {new Intl.NumberFormat('vi-VN').format(totalAmount)}₫
                <CopyButton text={String(totalAmount)} />
              </span>
            </div>
            <div className="flex justify-between items-center px-4 py-3">
              <span className="text-muted-foreground">Nội dung CK</span>
              <div className="flex items-center font-semibold" style={{ color: 'var(--accent)' }}>
                {transferContent}
                <CopyButton text={transferContent} />
              </div>
            </div>
          </div>

          {/* Notice */}
          <p className="text-xs text-amber-700 bg-amber-50 rounded-xl px-4 py-3 border border-amber-100">
            ⚠️ Sau khi chuyển khoản thành công, vui lòng nhấn nút <strong>"Tôi đã chuyển khoản"</strong> bên dưới để hoàn tất đặt hàng.
          </p>

          {/* Actions */}
          <button
            onClick={onConfirm}
            disabled={loading}
            className="w-full rounded-full py-4 text-sm font-semibold transition hover:opacity-90 flex items-center justify-center gap-2 disabled:opacity-50"
            style={{ backgroundColor: 'var(--foreground)', color: 'var(--background)' }}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="size-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                Đang xử lý...
              </span>
            ) : (
              <>
                <CheckCircle2 className="size-5" />
                Tôi đã chuyển khoản
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function CheckoutPage() {
  const navigate = useNavigate()
  const { items, total, count, clearCart } = useCart()
  const [loading, setLoading] = useState(false)
  const [bankInfo, setBankInfo] = useState<BankInfo | null>(null)
  const [showBankModal, setShowBankModal] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const [form, setForm] = useState({
    recipientName: '',
    recipientPhone: '',
    shippingAddress: '',
    note: '',
    paymentMethod: 'CASH'
  })

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      toast.error('Vui lòng đăng nhập để tiếp tục thanh toán')
      navigate('/login')
    }
  }, [navigate])

  // Prefetch bank info when BANK_TRANSFER selected
  useEffect(() => {
    if (form.paymentMethod === 'BANK_TRANSFER' && !bankInfo) {
      fetch(`${API_BASE}/api/bank-info`)
        .then(res => res.json())
        .then(data => setBankInfo(data.data))
        .catch(err => console.error('Lỗi lấy thông tin ngân hàng', err))
    }
  }, [form.paymentMethod, bankInfo])

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    if (count === 0) { toast.error('Giỏ hàng của bạn đang trống!'); return }
    if (!form.recipientName || !form.recipientPhone || !form.shippingAddress) {
      toast.error('Vui lòng điền đầy đủ thông tin giao hàng (Họ tên, SĐT, Địa chỉ)')
      return
    }

    // Nếu chọn chuyển khoản nhưng chưa hiện modal xác nhận thì hiện modal
    if (form.paymentMethod === 'BANK_TRANSFER' && !showBankModal) {
      setShowBankModal(true)
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/orders`, {
        method: 'POST',
        headers: authHeader(),
        body: JSON.stringify({
          recipientName: form.recipientName,
          recipientPhone: form.recipientPhone,
          shippingAddress: form.shippingAddress,
          note: form.note,
          paymentMethod: form.paymentMethod,
          checkoutFromCart: true
        })
      })

      if (res.ok) {
        const d = await res.json()
        setIsSuccess(true)
        setShowBankModal(false)
        navigate('/checkout/success', { state: { order: d.data }, replace: true })
        setTimeout(() => clearCart(), 500)
      } else {
        const d = await res.json()
        toast.error(d.message || 'Có lỗi xảy ra khi tạo đơn hàng')
      }
    } catch (err) {
      console.error(err)
      toast.error('Lỗi kết nối server')
    } finally {
      setLoading(false)
    }
  }

  // ─── Empty cart ───────────────────────────────────────────────────────────
  if (count === 0 && !showBankModal && !isSuccess) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center py-24 px-5 min-h-[60vh]" style={{ backgroundColor: '#FFF8F0' }}>
        <div className="text-center max-w-md">
          <div className="inline-flex items-center justify-center size-20 rounded-full bg-secondary mb-6">
            <ShoppingBag className="size-10 text-muted-foreground" />
          </div>
          <h1 className="font-display text-3xl font-medium mb-4">Giỏ Hàng Trống</h1>
          <p className="text-muted-foreground mb-8">
            Bạn chưa có sản phẩm nào trong giỏ hàng để thanh toán. Hãy tiếp tục mua sắm nhé!
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition hover:opacity-90"
            style={{ backgroundColor: 'var(--foreground)', color: 'var(--background)' }}
          >
            <ArrowLeft className="size-4" /> Tiếp tục mua sắm
          </Link>
        </div>
      </main>
    )
  }

  return (
    <>
      {/* Bank transfer modal – shown BEFORE order is finalized */}
      {showBankModal && bankInfo && (
        <BankTransferModal
          totalAmount={total}
          bankInfo={bankInfo}
          recipientPhone={form.recipientPhone}
          onConfirm={() => handleSubmit()}
          onClose={() => setShowBankModal(false)}
          loading={loading}
        />
      )}

      <main className="flex-1" style={{ backgroundColor: '#FFF8F0' }}>
        {/* Page Header with Breadcrumb */}
        <div style={{ backgroundColor: 'rgba(240,233,222,0.4)' }}>
          <div className="mx-auto max-w-7xl px-5 md:px-8 pt-28 pb-8">
            <nav className="flex items-center gap-1.5 text-xs uppercase tracking-widest mb-6" style={{ color: 'rgba(26,21,16,0.5)' }}>
              <Link to="/" className="hover:opacity-70 transition-opacity">Trang chủ</Link>
              <ChevronRight className="size-3" />
              <span style={{ color: BRAND_RED }}>Thanh toán</span>
            </nav>
            <h1 className="font-display text-3xl font-semibold text-center">Thông Tin Đặt Hàng</h1>
          </div>
        </div>

        <div className="py-12 px-5 max-w-7xl mx-auto w-full">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8 items-start">

              {/* ── LEFT: form ──────────────────────────────────── */}
              <div className="space-y-6">

                {/* Thông tin giao hàng */}
                <div className="bg-card rounded-3xl border p-6 md:p-8 shadow-sm" style={{ borderColor: 'var(--border)' }}>
                  <h2 className="flex items-center gap-2 font-display text-xl font-medium mb-6" style={{ color: BRAND_RED }}>
                    <Package className="size-5" /> Thông Tin Giao Hàng
                  </h2>
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>Họ và Tên *</label>
                      <input
                        type="text" required
                        value={form.recipientName}
                        onChange={e => setForm(f => ({ ...f, recipientName: e.target.value }))}
                        className="w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-1 transition-all"
                        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--secondary)' }}
                        placeholder="Nguyễn Văn A"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>Số Điện Thoại *</label>
                      <input
                        type="tel" required
                        value={form.recipientPhone}
                        onChange={e => setForm(f => ({ ...f, recipientPhone: e.target.value }))}
                        className="w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-1 transition-all"
                        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--secondary)' }}
                        placeholder="0901 234 567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>Địa Chỉ Giao Hàng *</label>
                      <textarea
                        required rows={2}
                        value={form.shippingAddress}
                        onChange={e => setForm(f => ({ ...f, shippingAddress: e.target.value }))}
                        className="w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-1 transition-all resize-none"
                        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--secondary)' }}
                        placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành phố"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>Ghi Chú (tuỳ chọn)</label>
                      <textarea
                        rows={2}
                        value={form.note}
                        onChange={e => setForm(f => ({ ...f, note: e.target.value }))}
                        className="w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-1 transition-all resize-none"
                        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--secondary)' }}
                        placeholder="Ghi chú cho shipper, yêu cầu đặc biệt..."
                      />
                    </div>
                  </div>
                </div>

                {/* Phương thức thanh toán */}
                <div className="bg-card rounded-3xl border p-6 md:p-8 shadow-sm" style={{ borderColor: 'var(--border)' }}>
                  <h2 className="flex items-center gap-2 font-display text-xl font-medium mb-6" style={{ color: BRAND_RED }}>
                    <Banknote className="size-5" /> Phương Thức Thanh Toán
                  </h2>
                  <div className="space-y-4">

                    {/* COD */}
                    <label
                      className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${form.paymentMethod === 'CASH' ? 'bg-secondary/30' : 'hover:bg-secondary/20'}`}
                      style={{ borderColor: form.paymentMethod === 'CASH' ? BRAND_RED : 'var(--border)', boxShadow: form.paymentMethod === 'CASH' ? `0 0 0 2px ${BRAND_RED}` : 'none' }}
                    >
                      <input
                        type="radio" name="paymentMethod" value="CASH"
                        checked={form.paymentMethod === 'CASH'}
                        onChange={() => setForm(f => ({ ...f, paymentMethod: 'CASH' }))}
                        className="mt-0.5"
                      />
                      <div>
                        <p className="font-medium text-sm">💵 Thanh Toán Khi Nhận Hàng (COD)</p>
                        <p className="text-xs text-muted-foreground mt-1">Nhận hàng rồi thanh toán tiền mặt cho shipper. Áp dụng toàn quốc.</p>
                      </div>
                    </label>

                    {/* BANK_TRANSFER */}
                    <label
                      className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${form.paymentMethod === 'BANK_TRANSFER' ? 'bg-secondary/30' : 'hover:bg-secondary/20'}`}
                      style={{ borderColor: form.paymentMethod === 'BANK_TRANSFER' ? BRAND_RED : 'var(--border)', boxShadow: form.paymentMethod === 'BANK_TRANSFER' ? `0 0 0 2px ${BRAND_RED}` : 'none' }}
                    >
                      <input
                        type="radio" name="paymentMethod" value="BANK_TRANSFER"
                        checked={form.paymentMethod === 'BANK_TRANSFER'}
                        onChange={() => setForm(f => ({ ...f, paymentMethod: 'BANK_TRANSFER' }))}
                        className="mt-0.5"
                      />
                      <div className="w-full">
                        <p className="font-medium text-sm">🏦 Chuyển Khoản Ngân Hàng</p>
                        <p className="text-xs text-muted-foreground mt-1">Chuyển khoản trước, đơn hàng xử lý sau khi xác nhận thanh toán.</p>

                        {form.paymentMethod === 'BANK_TRANSFER' && (
                          <div className="mt-4 rounded-xl border p-4 bg-secondary/30" style={{ borderColor: 'var(--border)' }}>
                            {bankInfo ? (
                              <div className="space-y-3 text-sm">
                                <p className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Thông Tin Tài Khoản</p>
                                <div className="flex justify-between items-center border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                                  <span className="text-muted-foreground">Ngân hàng</span>
                                  <span className="font-semibold uppercase">{bankInfo.bankName}</span>
                                </div>
                                <div className="flex justify-between items-center border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                                  <span className="text-muted-foreground">Số tài khoản</span>
                                  <div className="flex items-center font-bold tracking-wider">
                                    {bankInfo.accountNumber}
                                    <CopyButton text={bankInfo.accountNumber} />
                                  </div>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="text-muted-foreground">Chủ tài khoản</span>
                                  <span className="font-semibold uppercase">{bankInfo.accountName}</span>
                                </div>
                                <p className="text-xs text-amber-700 bg-amber-50 rounded-lg px-3 py-2 mt-2 border border-amber-100">
                                  💡 Mã QR chính xác kèm số tiền sẽ hiển thị sau khi bạn xác nhận đặt hàng.
                                </p>
                              </div>
                            ) : (
                              <div className="flex items-center justify-center py-4 gap-2 text-sm text-muted-foreground">
                                <div className="size-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                                Đang tải thông tin ngân hàng...
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              {/* ── RIGHT: order summary ─────────────────────────── */}
              <div className="sticky top-24">
                <div className="bg-card rounded-3xl border shadow-sm overflow-hidden" style={{ borderColor: 'var(--border)' }}>
                  <div className="p-6 border-b" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--sage-soft)' }}>
                    <h2 className="flex items-center gap-2 font-display text-xl font-medium">
                      <ShoppingBag className="size-5" /> Đơn Hàng Của Bạn
                    </h2>
                    <p className="text-xs text-muted-foreground mt-1">{count} sản phẩm</p>
                  </div>

                  {/* Items */}
                  <div className="p-5 max-h-[320px] overflow-y-auto divide-y" style={{ borderColor: 'var(--border)' }}>
                    {items.map((item, idx) => (
                      <div
                        key={idx}
                        className={`flex gap-4 ${idx > 0 ? 'pt-4' : ''} ${idx < items.length - 1 ? 'pb-4' : ''}`}
                      >
                        <div className="size-16 rounded-xl overflow-hidden shrink-0 border" style={{ borderColor: 'var(--border)' }}>
                          {(item.productImageUrl || item.comboImageUrl) ? (
                            <img
                              src={item.productImageUrl || item.comboImageUrl || ''}
                              alt={item.productName || item.comboName}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-2xl" style={{ backgroundColor: 'var(--secondary)' }}>
                              🕯️
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm leading-snug truncate">{item.productName || item.comboName}</p>
                          <p className="text-xs text-muted-foreground mt-1">Số lượng: {item.quantity}</p>
                          <p className="text-sm font-semibold mt-1" style={{ color: BRAND_RED }}>
                            {new Intl.NumberFormat('vi-VN').format(item.unitPrice * item.quantity)}₫
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="p-5 border-t space-y-3" style={{ borderColor: 'var(--border)' }}>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Tạm tính</span>
                      <span>{new Intl.NumberFormat('vi-VN').format(total)}₫</span>
                    </div>
                    {/* <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Phí vận chuyển</span>
                      <span className="font-medium" style={{ color: BRAND_RED }}>Miễn phí 🎁</span>
                    </div> */}
                    <div className="flex justify-between items-center pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
                      <span className="font-semibold text-lg">Tổng cộng</span>
                      <span className="font-bold text-xl" style={{ color: BRAND_RED }}>
                        {new Intl.NumberFormat('vi-VN').format(total)}₫
                      </span>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="px-5 pb-6">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full rounded-full py-4 text-sm font-semibold transition hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
                      style={{ backgroundColor: 'var(--foreground)', color: 'var(--background)' }}
                    >
                      {loading ? (
                        <>
                          <div className="size-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                          Đang xử lý...
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="size-4" />
                          {form.paymentMethod === 'BANK_TRANSFER' ? 'Xác Nhận & Chuyển Khoản' : 'Đặt Hàng'}
                        </>
                      )}
                    </button>
                    <p className="text-xs text-center text-muted-foreground mt-3">
                      🔒 Thông tin của bạn được bảo mật tuyệt đối
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </form>
        </div>
      </main>
    </>
  )
}