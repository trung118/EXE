import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '@/components/ProductCard'
import Reveal from '@/components/Reveal'
import heroCandlesImage from '@/assets/image.png'
import storyCraftImage from '@/assets/story-craft.jpg'
import blogMeditationImage from '@/assets/blog-meditation.jpg'
import type { Product } from '@/data/products'

// Category icons (simple SVG placeholders — swap với real icons nếu có)
const CandleIcon = () => (
  <svg viewBox="0 0 40 40" className="w-8 h-8" fill="white" aria-hidden>
    <rect x="16" y="10" width="8" height="22" rx="2"/>
    <ellipse cx="20" cy="8" rx="3" ry="4"/>
  </svg>
)
const OilIcon = () => (
  <svg viewBox="0 0 40 40" className="w-8 h-8" fill="white" aria-hidden>
    <path d="M20 6c-4 4-8 8-8 14a8 8 0 0 0 16 0c0-6-4-10-8-14z"/>
  </svg>
)
const GiftIcon = () => (
  <svg viewBox="0 0 40 40" className="w-8 h-8" fill="white" aria-hidden>
    <rect x="8" y="18" width="24" height="16" rx="1"/>
    <rect x="6" y="12" width="28" height="7" rx="1"/>
    <path d="M20 12c0 0-4-8 0-8s4 8 0 8z"/>
    <path d="M20 12c0 0 4-8 0-8s-4 8 0 8z" opacity="0.5"/>
  </svg>
)

const BRAND_RED = '#C0392B'

const categories = [
  { label: 'Nến thơm', href: '/shop', icon: <CandleIcon /> },
  { label: 'Quà tặng', href: '/combo', icon: <GiftIcon /> },
]

export default function HomePage() {
  const [bestSellers, setBestSellers] = useState<Product[]>([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/products?size=4')
        const data = await res.json()
        const productItems = data?.data?.content || []

        const mappedProducts: Product[] = productItems.slice(0, 4).map((p: any) => ({
          id: p.id,
          slug: p.id,
          name: p.name,
          category: p.categoryName,
          categoryIcon: '',
          price: p.price,
          burnTime: p.burnTimeHours || 0,
          weight: p.weightGrams || 0,
          description: p.description || '',
          details: [],
          images: [p.imageUrl]
        }))

        setBestSellers(mappedProducts)
      } catch (error) {
        console.error('Error fetching home data:', error)
      }
    }
    fetchData()
  }, [])

  return (
    <main className="flex-1 w-full bg-[#FFF8F0]">

      {/* ===== HERO ===== */}
      <section className="relative w-full h-[90vh] min-h-[500px] overflow-hidden">
        <img
          src={heroCandlesImage}
          alt="Nến Thơm Du Hương"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />
        {/* Warm red overlay */}
        <div className="absolute inset-0" style={{ backgroundColor: 'rgba(160,40,30,0.45)' }} />

        {/* Centered text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h1
            className="font-display text-6xl md:text-8xl font-normal text-white leading-tight drop-shadow-lg"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", letterSpacing: '-0.01em' }}
          >
            Du hương
          </h1>
          <p
            className="mt-3 text-white/90 text-xs md:text-sm font-light uppercase tracking-[0.35em]"
          >
            Scent of Lifestyle
          </p>
        </div>
      </section>

      {/* ===== DANH MỤC CATEGORY ===== */}
      <section className="w-full max-w-3xl mx-auto px-6 py-14 flex justify-center gap-16 md:gap-24">
        {categories.map((cat) => (
          <Link
            key={cat.href}
            to={cat.href}
            className="flex flex-col items-center gap-3 group"
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
              style={{ backgroundColor: BRAND_RED }}
            >
              {cat.icon}
            </div>
            <span
              className="text-sm font-medium"
              style={{ color: BRAND_RED, fontFamily: "'Dancing Script', cursive, serif" }}
            >
              {cat.label}
            </span>
          </Link>
        ))}
      </section>

      {/* ===== SẢN PHẨM NỔI BẬT ===== */}
      <section className="w-full max-w-[1400px] mx-auto px-6 md:px-12 pb-20">
        <h2
          className="text-center text-2xl md:text-3xl font-semibold mb-12"
          style={{ color: BRAND_RED, fontFamily: "'Dancing Script', cursive, serif", fontSize: '2rem' }}
        >
          Dòng sản phẩm nổi bật
        </h2>

        {bestSellers.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
            {bestSellers.map((product, i) => (
              <Reveal key={product.id} delay={i * 100}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="text-center py-10" style={{ color: BRAND_RED, opacity: 0.5 }}>
            Đang tải sản phẩm...
          </p>
        )}

        <div className="flex justify-center mt-12">
          <Link
            to="/shop"
            className="inline-block px-10 py-3 text-xs uppercase tracking-widest font-bold border-2 transition-colors duration-300 hover:text-white"
            style={{ borderColor: BRAND_RED, color: BRAND_RED }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = BRAND_RED
              ;(e.currentTarget as HTMLAnchorElement).style.color = '#fff'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'transparent'
              ;(e.currentTarget as HTMLAnchorElement).style.color = BRAND_RED
            }}
          >
            Xem Tất Cả
          </Link>
        </div>
      </section>

      

      {/* ===== BANNER CÂU CHUYỆN THƯƠNG HIỆU ===== */}
      <section className="w-full flex flex-col md:flex-row min-h-[500px]" style={{ backgroundColor: '#FFF8F0' }}>
        <div className="flex-1 flex flex-col justify-center items-start px-8 md:px-20 py-16 lg:px-28">
          <Reveal>
            <h2
              className="text-4xl md:text-5xl font-medium text-black mb-6 leading-tight"
              style={{ color: BRAND_RED, fontFamily: "'Dancing Script', cursive, serif", fontSize: '2rem' }}
            >
              Khởi nguồn của <br />Du Hương
            </h2>
            <p className="text-gray-600 text-sm leading-[1.9] max-w-md mb-10">
              Du Hương là thương hiệu nến thơm cao cấp chuyên về sáp dừa tự nhiên, lấy cảm hứng từ sự phong phú của vùng nguyên liệu Việt Nam. Hành trình của chúng tôi bắt đầu từ tình yêu dành cho mùi hương, không gian sống, và tinh thần quê hương.
            </p>
            <Link
              to="/about"
              className="inline-block px-10 py-3.5 text-xs font-bold uppercase tracking-[0.2em] border-2 transition-colors duration-300"
              style={{ borderColor: BRAND_RED, color: BRAND_RED }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = BRAND_RED
                ;(e.currentTarget as HTMLAnchorElement).style.color = '#fff'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'transparent'
                ;(e.currentTarget as HTMLAnchorElement).style.color = BRAND_RED
              }}
            >
              Về Chúng Tôi
            </Link>
          </Reveal>
        </div>

        <div className="flex-1 relative min-h-[400px] md:min-h-full overflow-hidden">
          <img
            src={blogMeditationImage}
            alt="Câu chuyện Du Hương"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
          />
        </div>
      </section>
    </main>
  )
}
