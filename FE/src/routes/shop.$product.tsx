import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ShoppingBag } from 'lucide-react'
import { useCart } from '@/store/cart'
import type { Product } from '@/data/products'
const BRAND_RED = '#B5281C'

export default function ProductDetailPage() {
  const { product: id } = useParams<{ product: string }>()
  const { addItem } = useCart()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`)
        const data = await res.json()
        if (data) {
          // Check if data is wrapped or direct
          const p = data.data || data
          const mappedProduct: Product = {
            id: p.id,
            slug: p.id,
            name: p.name,
            category: p.categoryName,
            categoryIcon: '',
            price: p.price,
            burnTime: p.burnTimeHours,
            weight: p.weightGrams,
            description: p.description,
            details: [
              p.wickType ? `Bấc: ${p.wickType}` : '',
              p.scentProfile?.moodDescription ? `Cảm hứng: ${p.scentProfile.moodDescription}` : '',
              p.scentProfile?.usageContext ? `Mục đích: ${p.scentProfile.usageContext}` : ''
            ].filter(Boolean),
            images: [p.imageUrl]
          }
          setProduct(mappedProduct)
        }
      } catch (error) {
        console.error('Error fetching product:', error)
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchProduct()
    }
  }, [id])

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('vi-VN').format(price) + '₫'

  if (loading) {
    return (
      <main className="flex-1 flex items-center justify-center py-24">
        <p className="font-display text-xl text-muted-foreground">Đang tải sản phẩm...</p>
      </main>
    )
  }

  if (!product) {
    return (
      <main className="flex-1 flex items-center justify-center py-24">
        <div className="text-center">
          <h1 className="font-display text-3xl font-medium">Sản phẩm không tìm thấy</h1>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition hover:opacity-90"
            style={{ backgroundColor: 'var(--foreground)', color: 'var(--background)' }}
          >
            <ArrowLeft className="size-4" /> Quay lại cửa hàng
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="flex-1 bg-white animate-fade-in-up pt-10 pb-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 py-12 md:py-16">
        {/* Breadcrumb */}
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-gray-500 hover:text-black transition-colors mb-12"
        >
          <ArrowLeft className="size-3" /> Quay Lại Cửa Hàng
        </Link>

        <div className="grid gap-16 lg:grid-cols-2">
          {/* Images */}
          <div className="space-y-4">
            <div className="overflow-hidden bg-gray-100 aspect-square">
              <img
                src={product.images[0]}
                alt={product.name}
                className="size-full object-cover hover:scale-105 transition-transform duration-1000"
              />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-3 gap-4">
                {product.images.map((img, i) => (
                  <div key={i} className="overflow-hidden bg-gray-100 aspect-square cursor-pointer">
                    <img src={img} alt={`${product.name} ${i + 1}`} className="size-full object-cover hover:opacity-80 transition-opacity" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.2em] text-gray-400">{product.category}</p>
            <h1 className="mt-4 font-cormorant text-4xl md:text-5xl lg:text-6xl font-medium leading-tight">{product.name}</h1>

            <p className="mt-6 text-xl tracking-[0.1em] text-gray-600">{formatPrice(product.price)}</p>
            <p className="mt-2 text-[11px] uppercase tracking-widest text-gray-400">
              Thời gian cháy: {product.burnTime} giờ · Trọng lượng: {product.weight}g
            </p>

            <div className="mt-10 h-px w-16 bg-gray-200"></div>

            <p className="mt-10 text-[15px] leading-[2.2] text-gray-600">
              {product.description}
            </p>

            {product.details.length > 0 && (
              <ul className="mt-8 space-y-3">
                {product.details.map(detail => (
                  <li key={detail} className="flex items-start gap-3 text-[14px] leading-relaxed text-gray-600">
                    <span className="mt-1 text-black text-[10px]">■</span> {detail}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-12">
              <button
  onClick={() => addItem(product.id, 1)}
  className="w-full py-5 text-xs font-bold uppercase tracking-[0.2em] transition-opacity hover:opacity-85 flex items-center justify-center gap-3"
  style={{ backgroundColor: BRAND_RED, color: '#fff' }}
>
  <ShoppingBag className="size-4" aria-hidden /> Thêm Vào Giỏ
</button>
            </div>

            {/* <div
              className="mt-8 rounded-2xl p-5 text-sm"
              style={{ backgroundColor: 'var(--secondary)', color: 'rgba(26,21,16,0.75)' }}
            >
              <p>🚚 Giao hàng toàn quốc 2–4 ngày làm việc</p>
              <p className="mt-1">🎁 Gói quà miễn phí theo yêu cầu</p>
              <p className="mt-1">↩️ Đổi trả trong 7 ngày nếu không hài lòng</p>
            </div> */}
          </div>
        </div>
      </div>
    </main>
  )
}
