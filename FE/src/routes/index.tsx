import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '@/components/ProductCard'
import Reveal from '@/components/Reveal'
import heroCandlesImage from '@/assets/image-Picsart-AiImageEnhancer.png'
import heroImage from '@/assets/hero.jpg'
import candleBathImage from '@/assets/55294e3d-3018-4890-9afd-28258fd20c63.png'
import candleGiftImage from '@/assets/_DSC6052.jpg'
import storyCraftImage from '@/assets/story-craft.jpg'
import blogMeditationImage from '@/assets/blog-meditation.jpg'
import type { Product } from '@/data/products'
import { API_BASE } from '@/lib/config'
import { generateSlug } from '@/lib/utils'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Pagination, Navigation } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'
import { ChevronRight, ArrowUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '@/store/cart'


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
  const [blogs, setBlogs] = useState<any[]>([])
  const [swiper, setSwiper] = useState<SwiperType | null>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHoveringHero, setIsHoveringHero] = useState(false)
  const [isHoveringButton, setIsHoveringButton] = useState(false)
  const circleRef = useRef<SVGCircleElement>(null)
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, blogRes] = await Promise.all([
          fetch(`${API_BASE}/api/products?size=20`),
          fetch(`${API_BASE}/api/blogs?size=20`)
        ])
        
        const prodData = await prodRes.json()
        const blogData = await blogRes.json()

        const productItems = prodData?.data?.content || []
        const mappedProducts: Product[] = productItems.map((p: any) => ({
          id: p.id,
          slug: p.name ? generateSlug(p.name) : p.id,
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

        const blogItems = blogData?.data?.content || []
        setBlogs(blogItems)
      } catch (error) {
        console.error('Error fetching home data:', error)
      }
    }
    fetchData()

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="flex-1 w-full bg-[#FFF8F0] relative">

      {/* ===== HERO ===== */}
      <section 
        className="hero-wrapper relative w-full h-[100svh] md:h-[100vh] min-h-[500px] overflow-hidden animate-fade-in group"
        onMouseMove={(e) => {
          setMousePos({ x: e.clientX, y: e.clientY })
          const target = e.target as HTMLElement
          const isButton = !!target.closest('a, button, .swiper-pagination')
          setIsHoveringButton(isButton)
        }}
        onMouseEnter={() => setIsHoveringHero(true)}
        onMouseLeave={() => setIsHoveringHero(false)}
      >
        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={1000}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={true}
          pagination={{
            clickable: true,
            renderBullet: (index:number, className:string) => {
              return `<span class="${className} custom-bullet"></span>`;
            }
          }}
          onSwiper={(s:SwiperType) => {
            setSwiper(s)
            // Dispatch initial slide brightness
            window.dispatchEvent(new CustomEvent('hero-slide-change', { detail: { isDark: s.realIndex === 1 } }))
          }}
          onSlideChange={(s:SwiperType) => {
            // Slide 0 = light background, Slide 1 = dark background
            window.dispatchEvent(new CustomEvent('hero-slide-change', { detail: { isDark: s.realIndex === 1 } }))
          }}
          onClick={(swiper:SwiperType, e:MouseEvent | PointerEvent | TouchEvent) => {
            const target = e.target as HTMLElement;
            if (target && !target.closest('a, button, .swiper-pagination')) {
              // Force slideNext even if currently transitioning (animating)
              ;(swiper as any).animating = false;
              swiper.slideNext();
            }
          }}
          onAutoplayTimeLeft={(s:SwiperType, time:number, progress:number) => {
            if (circleRef.current) {
              circleRef.current.style.strokeDashoffset = String(301.59 * progress);
            }
          }}
          className="w-full h-full"
        >
          {/* Slide 1 (Image only) */}
          <SwiperSlide>
            <img
              src={heroCandlesImage}
              alt="Du Hương - Scent of Lifestyle"
              className="absolute inset-0 min-w-full min-h-full w-full h-full object-cover object-center"
              fetchPriority="high"
            />
          </SwiperSlide>

          {/* Slide 2 (Text Content) */}
          <SwiperSlide>
            <img
                src={heroImage}
                alt="Thư Giãn Trọn Vẹn"
                className="absolute inset-0 min-w-full min-h-full w-full h-full object-cover object-center"
                loading="lazy"
            />
            {/* Dark gradient overlay for text readability on left */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent pointer-events-none" />

            <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-16 lg:px-28 max-w-4xl text-left z-10 pointer-events-none">
                <Reveal>
                  {/* <div className="mb-6 inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-white/90 text-[10px] sm:text-xs font-medium uppercase tracking-wider self-start shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-[#A0281E]" />
                    60% Sáp Dừa Việt Nam
                  </div> */}
                  <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-normal text-white leading-[1.1] drop-shadow-md" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                    Thư Giãn Trọn Vẹn<br/>
                    <span className="italic font-light">Từ Nến Thơm Việt Nam</span>
                  </h1>
                  <p className="mt-6 text-white/90 text-sm md:text-base font-light max-w-lg leading-relaxed drop-shadow-sm">
                    Nến thơm thủ công 100% tự nhiên — an toàn cho gia đình, ấm áp cho tâm hồn.
                  </p>
                  <div className="mt-10 flex flex-col sm:flex-row gap-4 pointer-events-auto">
                    <Link 
                      to="/shop" 
                      className="px-8 py-3.5 bg-[#9EAF97] hover:bg-[#C0392B] text-white text-sm font-medium transition-colors duration-300 rounded-full text-center shadow-lg"
                    >
                      Khám Phá Sản Phẩm
                    </Link>
                    {/* <Link 
                      to="/quiz" 
                      className="px-8 py-3.5 bg-transparent border border-white/60 hover:bg-[#C0392B] hover:border-[#C0392B] hover:text-white text-white text-sm font-medium transition-colors duration-300 rounded-full text-center"
                    >
                      Tìm Mùi Hương Cho Bạn
                    </Link> */}
                  </div>
                </Reveal>
            </div>
          </SwiperSlide>
        </Swiper>

        {/* Custom Cursor */}
        <div 
          className="fixed pointer-events-none z-50 flex items-center justify-center w-14 h-14 rounded-full bg-white text-[#C0392B] transition-opacity duration-300 ease-out shadow-lg mix-blend-normal"
          style={{ 
            left: mousePos.x, 
            top: mousePos.y, 
            transform: 'translate(-50%, -50%)',
            opacity: isHoveringHero && !isHoveringButton ? 1 : 0
          }}
        >
          <ChevronRight className="w-5 h-5 ml-0.5" />
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(192,57,43,0.15)" strokeWidth="4" />
              <circle 
                ref={circleRef}
                cx="50" cy="50" r="48" 
                fill="none" stroke="#C0392B" strokeWidth="4" 
                strokeDasharray="301.59" 
                strokeDashoffset="0"
                style={{ transition: 'stroke-dashoffset 0.1s linear' }}
              />
          </svg>
        </div>
        <style dangerouslySetInnerHTML={{__html: `
          .hero-wrapper { cursor: none; }
          .hero-wrapper a, .hero-wrapper button, .swiper-pagination { cursor: pointer; }

          .swiper-pagination {
            bottom: 20px !important;
            left: 50% !important;
            transform: translateX(-50%);
            width: auto !important;
            display: inline-flex !important;
            justify-content: center;
            align-items: center;
            gap: 16px;
            z-index: 20;
            padding: 16px 24px;
          }
          .swiper-pagination-bullet.custom-bullet {
            width: 12px;
            height: 12px;
            background: transparent;
            border: 2px solid #C0392B;
            opacity: 1;
            margin: 0 !important;
            transition: all 0.3s ease;
          }
          .swiper-pagination-bullet-active.custom-bullet {
            background: #C0392B;
          }
        `}} />
      </section>

      {/* ===== DANH MỤC CATEGORY ===== */}
      <section className="w-full px-4 md:px-8 py-16">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1: Nến Thơm */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-full h-[500px] md:h-[650px] overflow-hidden group cursor-pointer"
          >
            <motion.div 
              className="absolute inset-0 w-full h-full"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <img 
                src={candleBathImage}
                alt="Nến Thơm"
                className="w-full h-full object-cover"
              />
            </motion.div>
            {/* Subtle gradient overlay to make text readable */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/10 pointer-events-none transition-colors duration-500 group-hover:bg-black/10" />
            
            <div className="absolute top-12 left-0 right-0 flex flex-col items-center text-center px-6 pointer-events-none">
               <motion.h3 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.2, duration: 0.6 }}
                 className="text-4xl md:text-5xl text-white font-normal mb-3 drop-shadow-md"
                 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
               >
                 Nến Thơm
               </motion.h3>
               <motion.p 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.3, duration: 0.6 }}
                 className="text-white/95 text-sm italic font-light drop-shadow-sm mb-8"
               >
                Hương thơm tự nhiên, thư giãn không gian.
               </motion.p>
               <Link 
                 to="/shop" 
                 className="bg-white text-black px-10 py-3.5 text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#C0392B] hover:text-white transition-colors duration-300 pointer-events-auto"
               >
                 KHÁM PHÁ
               </Link>
            </div>
          </motion.div>

          {/* Card 2: Quà Tặng */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative w-full h-[500px] md:h-[650px] overflow-hidden group cursor-pointer"
          >
            <motion.div 
              className="absolute inset-0 w-full h-full"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <img 
                src={candleGiftImage}
                alt="Quà Tặng"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/10 pointer-events-none transition-colors duration-500 group-hover:bg-black/10" />
            
            <div className="absolute top-12 left-0 right-0 flex flex-col items-center text-center px-6 pointer-events-none">
               <motion.h3 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.4, duration: 0.6 }}
                 className="text-4xl md:text-5xl text-white font-normal mb-3 drop-shadow-md"
                 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
               >
                 Quà Tặng
               </motion.h3>
               <motion.p 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.5, duration: 0.6 }}
                 className="text-white/95 text-sm italic font-light drop-shadow-sm mb-8"
               >
                Món quà tinh tế, đong đầy yêu thương.
               </motion.p>
               <Link 
                 to="/combo" 
                 className="bg-white text-black px-10 py-3.5 text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#C0392B] hover:text-white transition-colors duration-300 pointer-events-auto"
               >
                 CHỌN QUÀ
               </Link>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ===== SẢN PHẨM NỔI BẬT ===== */}
      <section className="w-full max-w-[1400px] mx-auto px-6 md:px-12 pb-20 overflow-hidden">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-cormorant text-center text-3xl md:text-4xl font-medium mb-12"
          style={{ color: BRAND_RED }}
        >
          Dòng sản phẩm nổi bật
        </motion.h2>

        {bestSellers.length > 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative px-8"
          >
            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={40}
              slidesPerView={1}
              breakpoints={{
                768: { slidesPerView: 2 },
              }}
              navigation={{
                nextEl: '.swiper-button-next-prod',
                prevEl: '.swiper-button-prev-prod',
              }}
              loop={bestSellers.length > 2}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              className="!pb-4 max-w-5xl mx-auto"
            >
              {bestSellers.map((product, i) => (
                <SwiperSlide key={product.id}>
                  <Reveal delay={i * 200}>
                    <div className="transform transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl rounded-xl bg-white p-6 shadow-lg border border-[#F0E9DE] m-2">
                      <ProductCard product={product} />
                    </div>
                  </Reveal>
                </SwiperSlide>
              ))}
            </Swiper>
            {bestSellers.length > 2 && (
              <>
                <button className="swiper-button-prev-prod absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-lg border border-gray-100 text-[#C0392B] hover:bg-[#C0392B] hover:text-white transition-colors">
                  <ChevronRight className="w-6 h-6 rotate-180" />
                </button>
                <button className="swiper-button-next-prod absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-lg border border-gray-100 text-[#C0392B] hover:bg-[#C0392B] hover:text-white transition-colors">
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </motion.div>
        ) : (
          <p className="text-center py-10" style={{ color: BRAND_RED, opacity: 0.5 }}>
            Đang tải sản phẩm...
          </p>
        )}

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex justify-center mt-12"
        >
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
            Xem Tất Cả Sản Phẩm
          </Link>
        </motion.div>
      </section>

      {/* ===== BLOGS NỔI BẬT ===== */}
      <section className="w-full max-w-[1400px] mx-auto px-6 md:px-12 pb-20 overflow-hidden">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-cormorant text-center text-3xl md:text-4xl font-medium mb-12"
          style={{ color: BRAND_RED }}
        >
          Góc Chia Sẻ
        </motion.h2>

        {blogs.length > 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative px-8"
          >
            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={24}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
              }}
              navigation={{
                nextEl: '.swiper-button-next-blog',
                prevEl: '.swiper-button-prev-blog',
              }}
              loop={true}
              autoplay={{ delay: 4500, disableOnInteraction: false }}
              className="!pb-4"
            >
              {blogs.map((blog) => (
                <SwiperSlide key={blog.id}>
                  <Link to={`/blog/${blog.slug}`} className="block group h-full">
                    <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden mb-4 shadow-sm bg-gray-50">
                       <img 
                         src={blog.imageUrl || blogMeditationImage} 
                         alt={blog.title} 
                         className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                       />
                       {blog.categoryName && (
                         <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] uppercase font-semibold text-[#C0392B] tracking-wider shadow-sm">
                           {blog.categoryName}
                         </div>
                       )}
                    </div>
                    <h3 className="font-display text-lg font-medium text-gray-900 group-hover:text-[#C0392B] transition-colors line-clamp-2 mb-2 leading-snug">
                      {blog.title}
                    </h3>
                    <p className="text-sm text-gray-500 line-clamp-2 font-light">
                      {blog.excerpt || "Khám phá câu chuyện và cảm hứng từ thế giới mùi hương."}
                    </p>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
            {blogs.length > 4 && (
              <>
                <button className="swiper-button-prev-blog absolute left-0 top-[40%] -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md border border-gray-100 text-[#C0392B] hover:bg-[#C0392B] hover:text-white transition-colors">
                  <ChevronRight className="w-6 h-6 rotate-180" />
                </button>
                <button className="swiper-button-next-blog absolute right-0 top-[40%] -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md border border-gray-100 text-[#C0392B] hover:bg-[#C0392B] hover:text-white transition-colors">
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </motion.div>
        ) : (
          <p className="text-center py-10" style={{ color: BRAND_RED, opacity: 0.5 }}>
            Đang tải bài viết...
          </p>
        )}
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex justify-center mt-12"
        >
          <Link
            to="/blog"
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
            Đọc Thêm Góc Chia Sẻ
          </Link>
        </motion.div>
      </section>

      {/* ===== BANNER CÂU CHUYỆN THƯƠNG HIỆU ===== */}
      <section className="w-full flex flex-col-reverse md:flex-row min-h-[500px] overflow-hidden" style={{ backgroundColor: '#FFF8F0' }}>
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 flex flex-col justify-center items-start px-8 md:px-20 py-16 lg:px-28"
        >
          <h2
            className="font-cormorant text-4xl md:text-5xl font-medium mb-6 leading-tight"
            style={{ color: BRAND_RED, fontSize: '2.5rem' }}
          >
            Khởi nguồn của <br />Du Hương
          </h2>
          <p className="text-gray-600 text-sm leading-[1.9] max-w-md mb-10 font-light">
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
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex-1 relative min-h-[400px] md:min-h-full overflow-hidden"
        >
          <motion.img
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            src={blogMeditationImage}
            alt="Câu chuyện Du Hương"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </motion.div>
      </section>

      {/* ===== NÚT CUỘN LÊN ĐẦU TRANG ===== */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 p-3 rounded-full text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            style={{ backgroundColor: BRAND_RED }}
            aria-label="Cuộn lên đầu trang"
          >
            <ArrowUp className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

    </main>
  )
}
