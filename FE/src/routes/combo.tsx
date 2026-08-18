import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, ShoppingBag, Loader2, Package } from 'lucide-react'
import Reveal from '@/components/Reveal'
import { useCart } from '@/store/cart'
import { API_BASE } from '@/lib/config'

const BRAND_RED = '#C0392B'

interface ComboProduct {
  id: string
  name: string
  imageUrl: string
  price: number
}

interface Combo {
  id: string
  name: string
  description: string
  price: number
  giftSet: boolean
  imageUrl: string
  products: ComboProduct[]
}

export default function ComboPage() {
  const [combos, setCombos] = useState<Combo[]>([])
  const [loading, setLoading] = useState(true)
  const { addItem } = useCart()
  const [addingId, setAddingId] = useState<string | null>(null)

  // Add to state at the top of ComboPage:
  const [promos, setPromos] = useState<{
    triggerComboId: string
    giftProductName: string
    giftQuantityPerCombo: number
  }[]>([])

  useEffect(() => {

    const fetchCombos = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/combos`)
        const data = await res.json()
        // API might return data.data as array or data.data.content
        const items = Array.isArray(data?.data) ? data.data : (data?.data?.content || [])
        setCombos(items)
        // Add to the useEffect fetch block:
        fetch(`${API_BASE}/api/promotions/active`)
            .then(r => r.json())
            .then(d => setPromos(d?.data || []))
            .catch(() => {})
      } catch (error) {
        console.error('Error fetching combos:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchCombos()
  }, [])

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('vi-VN').format(price) + '₫'

  const handleAddToCart = async (comboId: string) => {
    setAddingId(comboId)
    await addItem(comboId, 1, true)
    setAddingId(null)
  }

  // Helper — finds the active promo for a given combo, if any:
  const promoForCombo = (comboId: string) =>
      promos.find(p => p.triggerComboId === comboId)

  return (
    <main className="flex-1" style={{ backgroundColor: '#FFF8F0' }}>
      {/* Page Header with Breadcrumb */}
      <div style={{ backgroundColor: 'rgba(240,233,222,0.4)' }}>
        <div className="mx-auto max-w-7xl px-5 md:px-8 pt-28 pb-14">
          <nav className="flex items-center gap-1.5 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-6" style={{ color: 'rgba(26,21,16,0.5)' }}>
            <Link to="/" className="hover:text-[#C0392B] transition-colors">Trang chủ</Link>
            <ChevronRight className="size-3" />
            <span style={{ color: BRAND_RED }}>Combo</span>
          </nav>

          <div className="text-center">
            <h1 className="font-cormorant text-4xl md:text-5xl lg:text-6xl font-medium mb-4" style={{ color: BRAND_RED }}>
              Combo
            </h1>
            <p className="max-w-lg mx-auto text-sm md:text-base font-light" style={{ color: 'rgba(26,21,16,0.7)' }}>
              Tiết kiệm hơn khi mua combo — Những bộ sản phẩm được chọn lọc kỹ càng, mang đến trải nghiệm hương thơm trọn vẹn.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 md:px-8 py-12">
        {/* Product Count */}
        <div className="flex items-center justify-start mb-10 pb-4 border-b" style={{ borderColor: 'rgba(26,21,16,0.1)' }}>
          <p className="text-sm font-medium uppercase tracking-widest" style={{ color: 'rgba(26,21,16,0.6)' }}>
            {combos.length} Combo
          </p>
        </div>

        {loading ? (
          <div className="py-24 flex flex-col items-center gap-4">
            <Loader2 className="size-8 animate-spin" style={{ color: BRAND_RED }} />
            <p className="text-sm uppercase tracking-widest" style={{ color: 'rgba(26,21,16,0.5)' }}>Đang tải combo...</p>
          </div>
        ) : combos.length === 0 ? (
          <div className="py-24 flex flex-col items-center gap-4">
            <Package className="size-12" style={{ color: 'rgba(26,21,16,0.3)' }} />
            <p className="text-sm uppercase tracking-widest" style={{ color: 'rgba(26,21,16,0.5)' }}>Chưa có combo nào.</p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            {combos.map((combo, i) => (
              <Reveal key={combo.id} delay={i * 100}>
                <article className="overflow-hidden rounded-3xl bg-card shadow-soft transition hover:shadow-hover group">
                  {/* Combo Image */}
                  <div className="relative overflow-hidden aspect-[4/3]">
                    {combo.imageUrl ? (
                      <img
                        src={combo.imageUrl}
                        alt={combo.name}
                        width={1200}
                        height={900}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: 'var(--sage-soft)' }}>
                        <Package className="size-16" style={{ color: 'rgba(26,21,16,0.2)' }} />
                      </div>
                    )}
                    {/* Badge */}
                    {combo.giftSet && (
                      <div className="absolute top-4 left-4">
                        <span className="bg-black text-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-full">
                          🎁 Set Quà Tặng
                        </span>
                      </div>
                    )}
                    {/* Gift promo banner */}
                    {(() => {
                      const promo = promoForCombo(combo.id)
                      if (!promo) return null
                      return (
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="rounded-xl px-3 py-2 text-xs font-semibold flex items-center gap-2"
                               style={{ backgroundColor: 'rgba(0,0,0,0.72)', color: '#fff', backdropFilter: 'blur(4px)' }}>
                            🎁 Tặng kèm: <span style={{ color: '#fde68a' }}>
                              {promo.giftProductName} ×{promo.giftQuantityPerCombo}
                            </span>
                            &nbsp;khi mua combo này
                          </div>
                        </div>
                      )
                    })()}
                  </div>

                  {/* Combo Info */}
                  <div className="p-7">
                    <h2 className="font-display text-xl md:text-2xl font-semibold mb-2">{combo.name}</h2>
                    {combo.description && (
                      <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(26,21,16,0.65)' }}>
                        {combo.description}
                      </p>
                    )}

                    {/* Products in Combo */}
                    {combo.products && combo.products.length > 0 && (
                      <div className="mb-5">
                        <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'rgba(26,21,16,0.45)' }}>
                          Các sản phẩm chính 
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {combo.products.map(p => (
                            <div key={p.id} className="flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium" style={{ backgroundColor: 'var(--sage-soft)', color: 'rgba(26,21,16,0.8)' }}>
                              {p.imageUrl && (
                                <img src={p.imageUrl} alt={p.name} className="size-5 rounded-full object-cover" />
                              )}
                              {p.name}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Price + Add to Cart */}
                    <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: 'rgba(26,21,16,0.08)' }}>
                      <p className="font-display text-2xl font-semibold">{formatPrice(combo.price)}</p>
                      <button
                        onClick={() => handleAddToCart(combo.id)}
                        disabled={addingId === combo.id}
                        className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition-opacity hover:opacity-85 rounded-full disabled:opacity-50"
                        style={{ backgroundColor: BRAND_RED, color: '#fff' }}
                      >
                        {addingId === combo.id ? (
                          <Loader2 className="size-4 animate-spin" />
                        ) : (
                          <ShoppingBag className="size-4" />
                        )}
                        Thêm Vào Giỏ
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        
      </div>
    </main>
  )
}