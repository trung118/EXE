import { Link } from 'react-router-dom'
import Reveal from '@/components/Reveal'
import { ChevronRight } from 'lucide-react'
import { giftSets } from '@/data/products'
const BRAND_RED = '#B5281C'

export default function GiftsPage() {
  const formatPrice = (price: number) =>
    new Intl.NumberFormat('vi-VN').format(price) + '₫'

  return (
    <main className="flex-1" style={{ backgroundColor: '#FFF8F0' }}>
      {/* Header with Breadcrumb */}
      <div style={{ backgroundColor: 'rgba(240,233,222,0.4)' }}>
        <div className="mx-auto max-w-7xl px-5 md:px-8 pt-28 pb-14">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs uppercase tracking-widest mb-6" style={{ color: 'rgba(26,21,16,0.5)' }}>
            <Link to="/" className="hover:opacity-70 transition-opacity">Trang chủ</Link>
            <ChevronRight className="size-3" />
            <span style={{ color: BRAND_RED }}>Set quà tặng</span>
          </nav>

          <div className="text-center">
            <p className="font-serif-italic text-sm" style={{ color: BRAND_RED }}>Combo quà tặng</p>
            <h1 className="mt-2 font-display text-4xl font-medium md:text-5xl">
              Set Quà Tặng — <span className="italic">Không Cần Suy Nghĩ Nhiều</span>
            </h1>
            <p className="mt-4 max-w-lg mx-auto text-sm" style={{ color: 'rgba(26,21,16,0.7)' }}>
              Mỗi hộp quà được đóng gói thủ công, kèm thiệp viết tay và gói giấy lụa miễn phí.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {giftSets.map((set, i) => (
            <Reveal key={set.id} delay={i * 100}>
              <article className="overflow-hidden rounded-3xl bg-card shadow-soft transition hover:shadow-hover">
                <img
                  src={set.image}
                  alt={set.name}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-7">
                  <h2 className="font-display text-2xl font-semibold">{set.name}</h2>
                  <ul className="mt-4 space-y-1.5 text-sm" style={{ color: 'rgba(26,21,16,0.75)' }}>
                    {set.items.map(item => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                  <div className="mt-6 flex items-center justify-between">
                    <p className="font-display text-2xl font-semibold">{formatPrice(set.price)}</p>
                    <button
                     className="w-full py-3 text-xs font-bold uppercase tracking-widest transition-opacity hover:opacity-85"
                     style={{ backgroundColor: BRAND_RED, color: '#fff' }}
                    >
                      Thêm Vào Giỏ
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Custom Order CTA */}
        <Reveal>
          <div className="mt-16 rounded-3xl p-10 text-center" style={{ backgroundColor: 'var(--sage-soft)' }}>
            <h3 className="font-display text-2xl font-medium">Muốn Tùy Chỉnh Hộp Quà?</h3>
            <p className="mt-3 text-sm" style={{ color: 'rgba(26,21,16,0.75)' }}>
              Liên hệ với chúng tôi để tạo combo riêng theo sở thích và ngân sách của bạn
            </p>
            <a
              href="mailto:dhug@dhug.vn"
              className="mt-6 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition hover:opacity-90"
              style={{ backgroundColor: 'var(--foreground)', color: 'var(--background)' }}
            >
              Liên Hệ Đặt Hàng
            </a>
          </div>
        </Reveal>
      </div>
    </main>
  )
}