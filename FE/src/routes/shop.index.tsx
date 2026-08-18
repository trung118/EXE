import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '@/components/ProductCard'
import Reveal from '@/components/Reveal'
import { ChevronRight } from 'lucide-react'
import type { Product } from '@/data/products'
// import {API_BASE} from "@/lib/config.ts";
// import { generateSlug } from '@/lib/utils';
import { fetchAllProducts } from '@/lib/api/products'

const BRAND_RED = '#C0392B'

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setProducts(await fetchAllProducts())
      } catch (err) {
        console.error('Error fetching products:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return (
    <main className="flex-1 w-full" style={{ backgroundColor: '#FFF8F0' }}>
      {/* Page Header with Breadcrumb */}
      <div style={{ backgroundColor: 'rgba(240,233,222,0.4)' }}>
        <div className="mx-auto max-w-[1600px] px-6 md:px-12 pt-28 pb-14">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-6" style={{ color: 'rgba(26,21,16,0.5)' }}>
            <Link to="/" className="hover:text-[#C0392B] transition-colors">Trang chủ</Link>
            <ChevronRight className="size-3" />
            <span style={{ color: BRAND_RED }}>Sản phẩm</span>
          </nav>

          <div className="text-center">
            <h1 className="font-cormorant text-5xl md:text-6xl font-medium mb-4" style={{ color: BRAND_RED }}>
              Tất cả sản phẩm
            </h1>
            <p className="max-w-lg mx-auto text-sm md:text-base font-light" style={{ color: 'rgba(26,21,16,0.7)' }}>
              Hương thơm từ tâm, dẫn lối an nhiên. Nơi bạn tìm thấy sự bình yên từ Du Hương.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1600px] px-6 md:px-12 py-12">
        {/* Product Count */}
        <div className="flex items-center justify-start mb-10 pb-4 border-b" style={{ borderColor: 'rgba(26,21,16,0.1)' }}>
          <p className="text-sm font-medium uppercase tracking-widest" style={{ color: 'rgba(26,21,16,0.6)' }}>
            {products.length} Sản phẩm
          </p>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="py-24 text-center">
            <p className="text-sm uppercase tracking-widest" style={{ color: 'rgba(26,21,16,0.5)' }}>Đang tải sản phẩm...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
              {products.map((product, i) => (
                <Reveal key={product.id} delay={i * 100}>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>

            {products.length === 0 && (
              <div className="py-24 text-center">
                <p className="text-sm uppercase tracking-widest" style={{ color: 'rgba(26,21,16,0.5)' }}>Không có sản phẩm nào.</p>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  )
}