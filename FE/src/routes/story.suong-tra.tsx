import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronDown, ArrowLeft } from 'lucide-react'

// Import images
import heroImg from '@/assets/suongtra1.png'
import productImg from '@/assets/suongtra2.jpg'

export default function StorySuongTra() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  })

  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Calculate animation values
  const scrollDistance = 150
  const progress = Math.min(scrollY / scrollDistance, 1)

  const textOpacity = progress
  const textY = 50 * (1 - progress)
  const overlayOpacity = 0.3 + progress * 0.4
  const arrowOpacity = Math.max(1 - scrollY / 100, 0)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main ref={containerRef} className="bg-[#FFF8F0] min-h-screen relative">
      {/* Removed Back button */}

      {/* HERO SECTION */}
      <section className="relative h-[130vh] w-full">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <div
            className="absolute inset-0 w-full h-full origin-center"
          >
            <img
              src={heroImg}
              alt="Sương Trà - Mưa trên cánh trà"
              className="w-full h-full object-cover"
            />
          </div>
          <div
            className="absolute inset-0 bg-black transition-opacity duration-75"
            style={{ opacity: overlayOpacity }}
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4 text-center z-10 pointer-events-none">
            <div
              className="transition-all duration-75"
              style={{ opacity: textOpacity, transform: `translateY(${textY}px)` }}
            >
              <span className="inline-block px-4 py-1.5 border border-white/30 rounded-full text-xs uppercase tracking-[0.3em] mb-6 backdrop-blur-md">
                Dành cho nữ
              </span>
              <h1 className="font-cormorant text-6xl md:text-8xl lg:text-9xl font-medium mb-4 drop-shadow-lg">
                Sương Trà
              </h1>
              <p className="text-xl md:text-2xl font-light italic opacity-90 font-cormorant tracking-wide">
                Mưa trên cánh trà
              </p>
            </div>
          </div>

          <div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/70 animate-bounce transition-opacity duration-75"
            style={{ opacity: arrowOpacity }}
          >
            <ChevronDown size={32} strokeWidth={1} />
          </div>
        </div>
      </section>

      {/* STORY SECTION */}
      <section className="relative py-24 md:py-40 px-6 md:px-12 max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        {/* Floating Product Image */}
        <motion.div
          className="w-full lg:w-1/2 relative flex justify-center"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div
            animate={{ y: [-15, 15, -15] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-[80%] md:w-[60%] lg:w-[80%]"
          >
            <img
              src={productImg}
              alt="Sản phẩm Sương Trà"
              className="w-full h-auto drop-shadow-2xl"
            />
          </motion.div>
          {/* Decorative background element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] aspect-square rounded-full bg-gradient-to-tr from-[#e6d9c9] to-transparent opacity-50 blur-3xl -z-10" />
        </motion.div>

        {/* Story Text */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-8 text-gray-800">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl font-light leading-relaxed"
          >
            <span className="text-3xl font-cormorant text-[#B5281C]">Có những ngày ta chỉ muốn trở về với chính mình.</span><br /><br />
            Sau cơn mưa đầu mùa, những cánh trà trắng khẽ rung trong gió. Hương mộc tê thoảng qua như lời hỏi han dịu dàng mà ta dành cho bản thân sau những tháng ngày tất bật.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl font-light leading-relaxed"
          >
            <strong>"Sương Trà"</strong> là khoảnh khắc ngồi bên khung cửa sổ, lắng nghe tiếng mưa rơi và cho phép mình được nghỉ ngơi. Không cần vội vàng, không cần hoàn hảo, chỉ cần hiện diện và cảm nhận sự bình yên đang nở hoa từ bên trong.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl font-medium italic text-gray-600"
          >
            Một mùi hương dành cho những tâm hồn dịu dàng, luôn biết cách yêu thương chính mình.
          </motion.p>
        </div>
      </section>

      {/* TAGLINE SECTION */}
      <section className="relative py-32 md:py-48 px-4 bg-[#B5281C] text-white overflow-hidden flex items-center justify-center">
        {/* Abstract shapes/textures can be added here if needed */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-center z-10"
        >
          <h2 className="font-cormorant text-5xl md:text-7xl lg:text-8xl font-normal leading-tight italic px-4">
            "Sau cơn mưa, <br className="md:hidden" />lòng người cũng nở hoa."
          </h2>
          <div className="mt-16 flex justify-center">
            <Link
              to="/shop/suong-tra" // Adjust if the exact slug is different
              className="inline-block px-12 py-4 border-2 border-white text-sm font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-[#B5281C] transition-colors duration-500"
            >
              Khám Phá Sương Trà
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  )
}
