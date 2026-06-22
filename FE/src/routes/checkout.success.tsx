import { Link } from 'react-router-dom'
import { CheckCircle2, ArrowRight, Package, ChevronRight } from 'lucide-react'

const BRAND_RED = '#C0392B'

export default function CheckoutSuccessPage() {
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
        <div className="text-center max-w-md">
          <div className="inline-flex items-center justify-center size-24 rounded-full bg-green-50 mb-8 mx-auto shadow-sm">
            <CheckCircle2 className="size-12 text-green-600" />
          </div>
          <h1 className="font-display text-4xl font-semibold mb-4">Đặt Hàng Thành Công!</h1>
          <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
            Cảm ơn bạn đã tin tưởng và mua sắm tại D'Hug. Đơn hàng của bạn đang được chúng tôi xử lý và sẽ giao đến bạn trong thời gian sớm nhất.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/order"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition bg-secondary hover:bg-secondary/80"
              style={{ color: 'var(--foreground)' }}
            >
              <Package className="size-4" /> Xem đơn hàng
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