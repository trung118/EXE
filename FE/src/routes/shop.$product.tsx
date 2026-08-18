import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ShoppingBag, Minus, Plus, Clock, Weight, Flame, MapPin, Leaf, Wind, BookOpen, FlaskConical } from 'lucide-react'
import { useCart } from '@/store/cart'
import type { Product } from '@/data/products'
// import { API_BASE } from "@/lib/config.ts"
// import { generateSlug } from '@/lib/utils'
import { fetchProductByIdOrSlug } from '@/lib/api/products'
import { isCandle } from '@/data/products'
type SpecItem = { icon: React.ReactNode; label: string; value: string }

const BRAND_RED = '#B5281C'

export default function ProductDetailPage() {
  const { product: id } = useParams<{ product: string }>()
  const { addItem } = useCart()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (id) setProduct(await fetchProductByIdOrSlug(id))
      } catch (err) {
        console.error('Error fetching product:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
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

  // Build spec items for the info grid
  const specItems = isCandle(product) ? [
    { icon: <Clock className="size-4" />, label: 'Thời gian cháy', value: `${product.burnTime} giờ` },
    { icon: <Weight className="size-4" />, label: 'Trọng lượng', value: `${product.weight}g` },
    product.minRange && product.maxRange
        ? { icon: <Wind className="size-4" />, label: 'Phạm vi tỏa hương', value: `${product.minRange}–${product.maxRange}m²` }
        : null,
    product.origin
        ? { icon: <MapPin className="size-4" />, label: 'Nguồn gốc', value: product.origin }
        : null,
    product.scent
        ? { icon: <Flame className="size-4" />, label: 'Mùi hương', value: product.scent }
        : null,
  ].filter(Boolean) as SpecItem[] : []

  return (
    <main className="flex-1 animate-fade-in-up pt-10 pb-24" style={{ backgroundColor: '#FFF8F0' }}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 py-12 md:py-16">
        {/* Breadcrumb */}
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gray-700 hover:text-black transition-colors mb-12"
        >
          <ArrowLeft className="size-4" /> Quay Lại Cửa Hàng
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
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#B5281C]">{product.category}</p>
            <h1 className="mt-4 font-cormorant text-4xl md:text-5xl lg:text-6xl font-medium leading-tight">{product.name}</h1>

            <p className="mt-6 text-xl tracking-[0.1em] text-gray-800 font-medium">{formatPrice(product.price)}</p>

            {/* ── Specs Grid ── */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {specItems.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm"
                  style={{ backgroundColor: 'rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.06)' }}
                >
                  <span className="text-[#B5281C] shrink-0">{item.icon}</span>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 leading-none mb-0.5">{item.label}</p>
                    <p className="font-medium text-gray-800 text-sm truncate">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 h-px w-16 bg-gray-200"></div>

            {/* ── Mô tả ── */}
            <p className="mt-8 text-[15px] leading-[2.2] text-gray-600">
              {product.description}
            </p>

            {/* ── Thành phần nguyên liệu ── */}
            {isCandle(product) && product.ingredient && (
              <div className="mt-6">
                <div className="flex items-center gap-2 mb-2">
                  <FlaskConical className="size-4 text-[#B5281C]" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-gray-700">Thành phần nguyên liệu</span>
                </div>
                <p className="text-[14px] leading-relaxed text-gray-600 pl-6">{product.ingredient}</p>
              </div>
            )}

            {/* ── Hướng dẫn sử dụng ── */}
            {isCandle(product) && product.instructions && (
              <div className="mt-6">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="size-4 text-[#B5281C]" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-gray-700">Hướng dẫn sử dụng</span>
                </div>
                <p className="text-[14px] leading-relaxed text-gray-600 pl-6 whitespace-pre-line">{product.instructions}</p>
              </div>
            )}

            {/* ── Bấc / chi tiết khác ── */}
            {isCandle(product) && product.details.length > 0 && (
              <div className="mt-6">
                <div className="flex items-center gap-2 mb-2">
                  <Leaf className="size-4 text-[#B5281C]" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-gray-700">Chi tiết sản phẩm</span>
                </div>
                <ul className="space-y-2 pl-6">
                  {product.details.map(detail => (
                    <li key={detail} className="flex items-start gap-3 text-[14px] leading-relaxed text-gray-600">
                      <span className="mt-1 text-black text-[10px]">■</span> {detail}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* ── Add to cart ── */}
            <div className="mt-12">
              <div className="flex items-center gap-6 mb-6">
                <div className="flex items-center bg-white border" style={{ borderColor: 'var(--border)' }}>
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="p-3 hover:bg-gray-50 transition-colors text-black"
                  >
                    <Minus className="size-4" />
                  </button>
                  <span className="w-10 text-center font-medium text-sm text-black">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(q => Math.min(product.stockQuantity || 99, q + 1))}
                    className="p-3 hover:bg-gray-50 transition-colors text-black"
                  >
                    <Plus className="size-4" />
                  </button>
                </div>
                <span className="text-sm text-gray-500">
                  Còn: <span className="font-medium text-black">{product.stockQuantity || 0}</span> sản phẩm
                </span>
              </div>

              <button
                onClick={() => addItem(product.id, quantity)}
                className="w-full py-5 text-xs font-bold uppercase tracking-[0.2em] transition-opacity hover:opacity-85 flex items-center justify-center gap-3"
                style={{ backgroundColor: BRAND_RED, color: '#fff' }}
              >
                <ShoppingBag className="size-4" aria-hidden /> Thêm Vào Giỏ
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
