import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

const BRAND_RED = '#C0392B'

export default function Combo() {
  return (
    <main className="flex-1" style={{ backgroundColor: '#FFF8F0' }}>
      {/* Page Header with Breadcrumb */}
      <div style={{ backgroundColor: 'rgba(240,233,222,0.4)' }}>
        <div className="mx-auto max-w-7xl px-5 md:px-8 pt-28 pb-14">
          <nav className="flex items-center gap-1.5 text-xs uppercase tracking-widest mb-6" style={{ color: 'rgba(26,21,16,0.5)' }}>
            <Link to="/" className="hover:opacity-70 transition-opacity">Trang chủ</Link>
            <ChevronRight className="size-3" />
            <span style={{ color: BRAND_RED }}>Combo</span>
          </nav>

          <div className="text-center">
            <p className="font-serif-italic text-sm" style={{ color: BRAND_RED }}>Combo sản phẩm</p>
            <h1 className="mt-2 font-display text-4xl font-medium md:text-5xl">
              Combo
            </h1>
            <p className="mt-4 max-w-lg mx-auto text-sm" style={{ color: 'rgba(26,21,16,0.7)' }}>
              Tính năng đang phát triển — Vui lòng quay lại sau!
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center py-16 px-5">
        <p className="font-display text-2xl font-medium" style={{ color: 'rgba(26,21,16,0.5)' }}>Tính năng đang phát triển</p>
      </div>
    </main>
  )
}