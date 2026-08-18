import { useState, useEffect, useCallback, useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Package, FileText, ShoppingCart, Plus, Pencil, Trash2, X, ChevronLeft, ChevronRight, Upload, Banknote, Loader2, AlertCircle, Menu, Layers, Search, Check, Gift} from 'lucide-react'
import logoImg from '@/assets/LOGO (1).jpg'
import ConfirmModal from '@/components/ConfirmModal'
import { API_BASE } from '@/lib/config'

// ─── Auth helper ─────────────────────────────────────────────────────────────
function authHeader() {
  const token = localStorage.getItem('token')
  return { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }
}

// ─── Types ────────────────────────────────────────────────────────────────────
interface Product {
  id: string; name: string; description: string; price: number
  stockQuantity: number; productType: 'CANDLE' | 'TEALIGHT' | 'MATCH'
  burnTimeHours: number; weightGrams: number
  wickType: string; imageUrl: string; categoryName: string
  category?: string; ingredient?: string; minRange?: number; maxRange?: number
  origin?: string; scent?: string; instructions?: string
}
interface Blog {
  id: string; title: string; slug: string; content: string
  summary: string; imageUrl: string; authorName: string
  published: boolean; createdAt: string
}
interface Order {
  id: string; orderCode: string; status: string; paymentStatus: string; totalAmount: number; shippingAddress: string
  recipientName: string; recipientPhone: string; note: string; paymentMethod: string
  createdAt: string; items: { productName: string; comboName?: string; quantity: number; unitPrice: number }[]
}
interface Category {
  id: string; name: string; slug: string; description: string
}
interface ComboProduct {
  id: string; name: string; imageUrl: string; price: number
}
interface Combo {
  id: string; name: string; description: string; price: number
  giftSet: boolean; imageUrl: string; products: ComboProduct[]
}

// ─── Empty form values ────────────────────────────────────────────────────────
type ProductFormType = {
  productType: 'CANDLE' | 'TEALIGHT' | 'MATCH'
  name: string; description: string; price: string; stockQuantity: string
  burnTimeHours: string; weightGrams: string; wickType: string; imageUrl: string
  category: string; ingredient: string; minRange: string; maxRange: string
  origin: string; scent: string; instructions: string
}

const emptyProduct: ProductFormType = {
  productType: 'CANDLE',
  name: '', description: '', price: '', stockQuantity: '',
  burnTimeHours: '', weightGrams: '', wickType: '', imageUrl: '', category: '',
  ingredient: '', minRange: '', maxRange: '', origin: '', scent: '', instructions: ''
}
const emptyBlog = {
  title: '', content: '', summary: '', imageUrl: '', published: false
}

// ─── Shared upload helper ─────────────────────────────────────────────────────
function authUploadHeader() {
  const token = localStorage.getItem('token')
  return { Authorization: `Bearer ${token}` }
}

async function uploadImage(endpoint: string, file: File): Promise<string> {
  const fd = new FormData()
  fd.append('file', file)
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: authUploadHeader(),
    body: fd,
  })
  if (!res.ok) throw new Error('Upload thất bại')
  const data = await res.json()
  return data.data as string // returned URL
}

// ─── ImageUpload component ────────────────────────────────────────────────────
// entityId       – id đã lưu trên server (undefined khi đang tạo mới)
// uploadPath     – prefix endpoint, VD '/api/products' → POST /api/products/{id}/image
// fixedUploadUrl – endpoint upload cố định (VD QR ngân hàng), không cần entityId
function ImageUpload({
  value,
  onChange,
  onFilePicked,
  label,
  entityId,
  uploadPath,
  fixedUploadUrl,
}: {
  value: string
  onChange: (url: string) => void
  onFilePicked?: (file: File) => void
  label: string
  entityId?: string
  uploadPath?: string
  fixedUploadUrl?: string
}) {
  const [preview, setPreview] = useState<string>(value)
  const [uploading, setUploading] = useState(false)
  const [uploadErr, setUploadErr] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  // keep preview in sync when value changes externally (e.g. open edit modal)
  useEffect(() => { setPreview(value) }, [value])

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadErr('')

    // Always show local preview immediately
    const objectUrl = URL.createObjectURL(file)
    setPreview(objectUrl)

    if (fixedUploadUrl) {
      setUploading(true)
      try {
        const url = await uploadImage(fixedUploadUrl, file)
        onChange(url)
        setPreview(url)
      } catch {
        setUploadErr('Upload thất bại. Vui lòng thử lại.')
      } finally {
        setUploading(false)
      }
    } else if (entityId && uploadPath) {
      setUploading(true)
      try {
        const url = await uploadImage(`${uploadPath}/${entityId}/image`, file)
        onChange(url)
        setPreview(url)
      } catch {
        setUploadErr('Upload thất bại. Vui lòng thử lại.')
      } finally {
        setUploading(false)
      }
    } else {
      onFilePicked?.(file)
    }
    // Reset input so same file can be picked again
    e.target.value = ''
  }

  return (
    <div>
      <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>{label}</label>

      {/* Drop-zone / preview */}
      <label
        className="relative flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed cursor-pointer transition hover:bg-secondary/40"
        style={{ borderColor: 'var(--border)', minHeight: 140, backgroundColor: preview ? 'transparent' : 'var(--secondary)' }}
      >
        {preview ? (
          <img src={preview} alt="Preview" className="w-full max-h-52 object-contain rounded-2xl" />
        ) : (
          <div className="flex flex-col items-center gap-2 py-6 text-muted-foreground">
            <Upload className="size-8" />
            <p className="text-sm font-medium">Nhấn để chọn ảnh</p>
            <p className="text-xs">PNG, JPG, WEBP – tối đa 10 MB</p>
          </div>
        )}
        {uploading && (
          <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/30">
            <Loader2 className="size-8 text-white animate-spin" />
          </div>
        )}
        <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
      </label>

      {/* Change button when already has image */}
      {preview && (
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition"
        >
          <Upload className="size-3.5" /> Đổi ảnh khác
        </button>
      )}

      {uploadErr && <p className="mt-1 text-xs text-red-500">{uploadErr}</p>}
      {!entityId && preview && preview.startsWith('blob:') && (
        <p className="mt-1 text-xs text-amber-600">📎 Ảnh sẽ được tải lên sau khi lưu.</p>
      )}
    </div>
  )
}

// ═════════════════════════════════════════════════════════════════════════════
// PRODUCT MANAGEMENT
// ═════════════════════════════════════════════════════════════════════════════
function ProductsTab() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const [form, setForm] = useState<typeof emptyProduct>(emptyProduct)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState({ text: '', type: '' })
  const [pendingImageFile, setPendingImageFile] = useState<File | null>(null)
  const [showConfirmDelete, setShowConfirmDelete] = useState(false)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)

  const fetchProducts = useCallback(async (p = 0) => {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/products?page=${p}&size=10`)
      const data = await res.json()
      setProducts(data?.data?.content || [])
      setTotalPages(data?.data?.totalPages || 1)
      setPage(p)
    } catch { setMsg({ text: 'Lỗi tải sản phẩm', type: 'error' }) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const openCreate = () => { setEditing(null); setForm(emptyProduct); setPendingImageFile(null); setShowModal(true) }
  const openEdit = (p: Product) => {
    setPendingImageFile(null)
    setEditing(p)
    setForm({
      productType: p.productType || 'CANDLE',
      name: p.name,
      description: p.description,
      price: String(p.price),
      stockQuantity: String(p.stockQuantity),
      burnTimeHours: String(p.burnTimeHours),
      weightGrams: String(p.weightGrams),
      wickType: p.wickType || '',
      imageUrl: p.imageUrl || '',
      category: p.category || p.categoryName || '',
      ingredient: p.ingredient || '',
      minRange: String(p.minRange || ''),
      maxRange: String(p.maxRange || ''),
      origin: p.origin || '',
      scent: p.scent || '',
      instructions: p.instructions || ''
    })
    setShowModal(true)
  }

  const handleSave = async () => {
    setSaving(true)
    setMsg({ text: '', type: '' })
    const isCandle = form.productType === 'CANDLE'
    const body: Record<string, unknown> = {
      productType: form.productType,
      name: form.name,
      description: form.description,
      price: Number(form.price),
      stockQuantity: Number(form.stockQuantity),
      imageUrl: form.imageUrl,
      category: form.category,
      // Candle-only fields — only included when type is CANDLE
      ...(isCandle && {
        burnTimeHours: form.burnTimeHours ? Number(form.burnTimeHours) : null,
        weightGrams: form.weightGrams ? Number(form.weightGrams) : null,
        wickType: form.wickType || null,
        ingredient: form.ingredient || null,
        minRange: form.minRange ? Number(form.minRange) : null,
        maxRange: form.maxRange ? Number(form.maxRange) : null,
        origin: form.origin || null,
        scent: form.scent || null,
        instructions: form.instructions || null,
      }),
    }
    try {
      const apiUrl = editing ? `${API_BASE}/api/products/${editing.id}` : `${API_BASE}/api/products`
      const method = editing ? 'PUT' : 'POST'
      const res = await fetch(apiUrl, {
        method,
        headers: authHeader(),
        body: JSON.stringify(body)
      })
      if (res.ok) {
        const saved = await res.json()
        const savedId: string = saved?.data?.id || editing?.id || ''
        let imageUrl = form.imageUrl

        if (pendingImageFile && savedId) {
          try {
            imageUrl = await uploadImage(`${API_BASE}/api/products/${savedId}/image`, pendingImageFile)
          } catch {
            setMsg({ text: 'Đã lưu sản phẩm nhưng upload ảnh thất bại', type: 'error' })
            setShowModal(false)
            fetchProducts(page)
            return
          }
          setPendingImageFile(null)
        }

        if (!editing && imageUrl && savedId) {
          await fetch(`${API_BASE}/api/products/${savedId}`, {
            method: 'PUT',
            headers: authHeader(),
            body: JSON.stringify({ ...body, imageUrl }),
          })
        }

        setMsg({ text: editing ? 'Cập nhật thành công!' : 'Tạo sản phẩm thành công!', type: 'success' })
        setShowModal(false)
        fetchProducts(page)
      } else {
        const d = await res.json()
        setMsg({ text: d.message || `Lỗi ${res.status}: Không có quyền hoặc dữ liệu không hợp lệ`, type: 'error' })
      }
    } catch { setMsg({ text: 'Lỗi kết nối server', type: 'error' }) }
    finally { setSaving(false) }
  }

  const handleDelete = (id: string) => {
    setConfirmDeleteId(id)
    setShowConfirmDelete(true)
  }

  const confirmDelete = async () => {
    if (!confirmDeleteId) return
    try {
      const res = await fetch(`${API_BASE}/api/products/${confirmDeleteId}`, { method: 'DELETE', headers: authHeader() })
      if (res.ok) { setMsg({ text: 'Đã xoá sản phẩm', type: 'success' }); fetchProducts(page) }
      else setMsg({ text: 'Xoá thất bại', type: 'error' })
    } catch { setMsg({ text: 'Lỗi kết nối', type: 'error' }) }
    finally { setShowConfirmDelete(false); setConfirmDeleteId(null) }
  }

  const textFields = [
    { label: 'Tên sản phẩm', key: 'name', type: 'text', placeholder: 'VD: Nến Oải Hương & Vanilla' },
    { label: 'Giá (VNĐ)', key: 'price', type: 'number', placeholder: '199000' },
    { label: 'Tồn kho', key: 'stockQuantity', type: 'number', placeholder: '50' },
    { label: 'Thời gian cháy (giờ)', key: 'burnTimeHours', type: 'number', placeholder: '40' },
    { label: 'Dung tích (gram)', key: 'weightGrams', type: 'number', placeholder: '200' },
    { label: 'Danh mục', key: 'category', type: 'text', placeholder: 'VD: Hoa Cỏ' },
    { label: 'Nguồn gốc', key: 'origin', type: 'text', placeholder: 'VD: Việt Nam' },
    { label: 'Mùi hương', key: 'scent', type: 'text', placeholder: 'VD: Sương Trà, Oải Hương' },
  ]

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="font-display text-xl sm:text-2xl font-semibold">Quản Lý Sản Phẩm</h2>
        <button onClick={openCreate} className="flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition hover:opacity-90 shrink-0" style={{ backgroundColor: 'var(--foreground)', color: 'var(--background)' }}>
          <Plus className="size-4" /> Thêm Sản Phẩm
        </button>
      </div>

      {msg.text && (
        <div className={`mb-4 rounded-xl px-4 py-3 text-sm ${msg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
          {msg.text}
        </div>
      )}

      {loading ? (
        <p className="text-center py-10 text-muted-foreground">Đang tải...</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: 'var(--border)' }}>
          <table className="w-full text-sm">
            <thead style={{ backgroundColor: 'var(--sage-soft)' }}>
              <tr>
                {['Ảnh', 'Tên sản phẩm', 'Loại', 'Danh mục', 'Giá', 'Tồn kho', 'Thao tác'].map(h => (
                  <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map((p, i) => (
                <tr key={p.id} style={{ borderTop: i > 0 ? '1px solid var(--border)' : 'none', backgroundColor: 'var(--card)' }}>
                  <td className="px-4 py-3">
                    {p.imageUrl ? (
                      <img src={p.imageUrl} alt={p.name} className="h-12 w-12 rounded-lg object-cover" />
                    ) : (
                      <div className="h-12 w-12 rounded-lg flex items-center justify-center text-lg" style={{ backgroundColor: 'var(--sage-soft)' }}>🕯️</div>
                    )}
                  </td>
                  <td className="px-4 py-3 font-medium max-w-[200px]">
                    <p className="truncate">{p.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{p.description?.substring(0, 50)}...</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full px-2.5 py-1 text-xs font-medium"
                          style={{ backgroundColor: 'var(--sage-soft)', color: 'var(--accent)' }}>
                      {{ CANDLE: '🕯 Nến', TEALIGHT: '🕯 Tealight', MATCH: '🔥 Diêm' }[p.productType] ?? p.productType}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{p.categoryName}</td>
                  <td className="px-4 py-3 font-medium">{new Intl.NumberFormat('vi-VN').format(p.price)}₫</td>
                  <td className="px-4 py-3">{p.stockQuantity}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(p)} className="rounded-lg p-2 transition hover:bg-blue-50 hover:text-blue-600">
                        <Pencil className="size-4" />
                      </button>
                      <button onClick={() => handleDelete(p.id)} className="rounded-lg p-2 transition hover:bg-red-50 hover:text-red-600">
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      <div className="flex items-center justify-center gap-3 mt-6">
        <button onClick={() => fetchProducts(page - 1)} disabled={page === 0} className="rounded-full p-2 hover:bg-secondary disabled:opacity-40 transition">
          <ChevronLeft className="size-4" />
        </button>
        <span className="text-sm text-muted-foreground">Trang {page + 1} / {totalPages}</span>
        <button onClick={() => fetchProducts(page + 1)} disabled={page >= totalPages - 1} className="rounded-full p-2 hover:bg-secondary disabled:opacity-40 transition">
          <ChevronRight className="size-4" />
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4" onClick={() => setShowModal(false)}>
          <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-card p-8 shadow-hover" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-xl font-semibold">{editing ? 'Sửa Sản Phẩm' : 'Thêm Sản Phẩm'}</h3>
              <button onClick={() => setShowModal(false)} className="rounded-full p-2 hover:bg-secondary"><X className="size-4" /></button>
            </div>

            <div className="flex flex-col gap-4">
              {/* ── Product Type Selector ── */}
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>
                  Loại sản phẩm
                </label>
                <div className="flex gap-2">
                  {(['CANDLE', 'TEALIGHT', 'MATCH'] as const).map(type => {
                    const labels = { CANDLE: '🕯 Nến thơm', TEALIGHT: '🕯 Tealight', MATCH: '🔥 Que diêm' }
                    const active = form.productType === type
                    return (
                        <button
                            key={type}
                            type="button"
                            onClick={() => setForm(f => ({ ...f, productType: type }))}
                            className="flex-1 rounded-xl border py-2 text-sm font-medium transition"
                            style={{
                              borderColor: active ? 'var(--foreground)' : 'var(--border)',
                              backgroundColor: active ? 'var(--foreground)' : 'transparent',
                              color: active ? 'var(--background)' : 'rgba(26,21,16,0.7)',
                            }}
                        >
                          {labels[type]}
                        </button>
                    )
                  })}
                </div>
              </div>
              {textFields.map(({ label, key, type, placeholder }) => (
                <div key={key}>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>{label}</label>
                  <input
                    type={type}
                    value={form[key as keyof typeof form]}
                    onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                    className="w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-1 transition-all"
                    style={{ borderColor: 'var(--border)', backgroundColor: 'transparent' }}
                    placeholder={placeholder}
                  />
                </div>
              ))}

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>Mô tả sản phẩm</label>
                <textarea
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  rows={3}
                  className="w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-1 transition-all resize-none"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'transparent' }}
                  placeholder="Mô tả sản phẩm..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>Thành phần nguyên liệu</label>
                <textarea
                  value={form.ingredient}
                  onChange={e => setForm(f => ({ ...f, ingredient: e.target.value }))}
                  rows={2}
                  className="w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-1 transition-all resize-none"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'transparent' }}
                  placeholder="VD: Sáp dừa, tinh dầu oải hương, bấc cotton"
                />
              </div>

              {/* Phạm vi tỏa hương */}
              {/* ── Candle-only fields ── */}
              {form.productType === 'CANDLE' && (
                  <>
                    {[
                      { label: 'Thời gian cháy (giờ)', key: 'burnTimeHours', placeholder: '40' },
                      { label: 'Dung tích (gram)', key: 'weightGrams', placeholder: '200' },
                      { label: 'Nguồn gốc', key: 'origin', placeholder: 'VD: Việt Nam' },
                      { label: 'Mùi hương', key: 'scent', placeholder: 'VD: Sương Trà, Oải Hương' },
                    ].map(({ label, key, placeholder }) => (
                        <div key={key}>
                          <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>{label}</label>
                          <input
                              type="number"
                              value={form[key as keyof typeof form]}
                              onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                              className="w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-1 transition-all"
                              style={{ borderColor: 'var(--border)', backgroundColor: 'transparent' }}
                              placeholder={placeholder}
                          />
                        </div>
                    ))}

                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>Thành phần nguyên liệu</label>
                      <textarea
                          value={form.ingredient}
                          onChange={e => setForm(f => ({ ...f, ingredient: e.target.value }))}
                          rows={2}
                          className="w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-1 transition-all resize-none"
                          style={{ borderColor: 'var(--border)', backgroundColor: 'transparent' }}
                          placeholder="VD: Sáp dừa, tinh dầu oải hương, bấc cotton"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>Phạm vi tỏa hương (m²)</label>
                      <div className="flex gap-3">
                        <input
                            type="number"
                            value={form.minRange}
                            onChange={e => setForm(f => ({ ...f, minRange: e.target.value }))}
                            className="flex-1 rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-1 transition-all"
                            style={{ borderColor: 'var(--border)', backgroundColor: 'transparent' }}
                            placeholder="Min (VD: 15)"
                        />
                        <span className="flex items-center text-muted-foreground">–</span>
                        <input
                            type="number"
                            value={form.maxRange}
                            onChange={e => setForm(f => ({ ...f, maxRange: e.target.value }))}
                            className="flex-1 rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-1 transition-all"
                            style={{ borderColor: 'var(--border)', backgroundColor: 'transparent' }}
                            placeholder="Max (VD: 20)"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>Hướng dẫn sử dụng</label>
                      <textarea
                          value={form.instructions}
                          onChange={e => setForm(f => ({ ...f, instructions: e.target.value }))}
                          rows={3}
                          className="w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-1 transition-all resize-none"
                          style={{ borderColor: 'var(--border)', backgroundColor: 'transparent' }}
                          placeholder="VD: Đốt nến trong phòng kín, cắt bấc còn 5mm trước khi thắp..."
                      />
                    </div>
                  </>
              )}

              <ImageUpload
                label="Ảnh sản phẩm"
                value={form.imageUrl}
                onChange={url => setForm(f => ({ ...f, imageUrl: url }))}
                entityId={editing?.id}
                uploadPath={`${API_BASE}/api/products`}
                onFilePicked={setPendingImageFile}
              />


            </div>

            <div className="mt-6 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 rounded-full border py-2.5 text-sm font-medium hover:bg-secondary transition" style={{ borderColor: 'var(--border)' }}>
                Huỷ
              </button>
              <button onClick={handleSave} disabled={saving} className="flex-1 rounded-full py-2.5 text-sm font-medium transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: 'var(--foreground)', color: 'var(--background)' }}>
                {saving ? 'Đang lưu...' : (editing ? 'Cập nhật' : 'Tạo mới')}
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={showConfirmDelete}
        title="Xoá sản phẩm"
        message="Bạn có chắc muốn xoá sản phẩm này? Hành động này không thể hoàn tác."
        confirmText="Xoá"
        cancelText="Huỷ"
        isDangerous={true}
        onConfirm={confirmDelete}
        onCancel={() => { setShowConfirmDelete(false); setConfirmDeleteId(null) }}
      />
    </div>
  )
}

// ═════════════════════════════════════════════════════════════════════════════
// BLOG MANAGEMENT
// ═════════════════════════════════════════════════════════════════════════════
function BlogsTab() {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Blog | null>(null)
  const [form, setForm] = useState<typeof emptyBlog>(emptyBlog)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState({ text: '', type: '' })
  const [pendingImageFile, setPendingImageFile] = useState<File | null>(null)
  const [showConfirmDelete, setShowConfirmDelete] = useState(false)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)

  const fetchBlogs = useCallback(async (p = 0) => {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/blogs/admin/all?page=${p}&size=10`, { headers: authHeader() })
      const data = await res.json()
      setBlogs(data?.data?.content || [])
      setTotalPages(data?.data?.totalPages || 1)
      setPage(p)
    } catch { setMsg({ text: 'Lỗi tải bài viết', type: 'error' }) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchBlogs() }, [fetchBlogs])

  const openCreate = () => { setEditing(null); setForm(emptyBlog); setPendingImageFile(null); setShowModal(true) }
  const openEdit = (b: Blog) => {
    setPendingImageFile(null)
    setEditing(b)
    setForm({
      title: b.title,
      content: b.content || '',
      summary: b.summary || '',
      imageUrl: b.imageUrl || '',
      published: b.published
    })
    setShowModal(true)
  }

  const handleSave = async () => {
    setSaving(true)
    setMsg({ text: '', type: '' })
    try {
      const url = editing ? `${API_BASE}/api/blogs/admin/${editing.id}` : `${API_BASE}/api/blogs/admin`
      const method = editing ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: authHeader(),
        body: JSON.stringify(form)
      })
      if (res.ok) {
        const saved = await res.json()
        const savedId: string = saved?.data?.id || editing?.id || ''
        let imageUrl = form.imageUrl

        if (pendingImageFile && savedId) {
          try {
            imageUrl = await uploadImage(`${API_BASE}/api/blogs/admin/${savedId}/image`, pendingImageFile)
          } catch {
            setMsg({ text: 'Đã lưu bài viết nhưng upload ảnh thất bại', type: 'error' })
            setShowModal(false)
            fetchBlogs(page)
            return
          }
          setPendingImageFile(null)
        }

        if (!editing && imageUrl && savedId) {
          await fetch(`${API_BASE}/api/blogs/admin/${savedId}`, {
            method: 'PUT',
            headers: authHeader(),
            body: JSON.stringify({ ...form, imageUrl }),
          })
        }

        setMsg({ text: editing ? 'Cập nhật thành công!' : 'Tạo bài viết thành công!', type: 'success' })
        setShowModal(false)
        fetchBlogs(page)
      } else {
        const d = await res.json()
        setMsg({ text: d.message || 'Có lỗi xảy ra', type: 'error' })
      }
    } catch { setMsg({ text: 'Lỗi kết nối server', type: 'error' }) }
    finally { setSaving(false) }
  }

  const handleDelete = (id: string) => {
    setConfirmDeleteId(id)
    setShowConfirmDelete(true)
  }

  const confirmDelete = async () => {
    if (!confirmDeleteId) return
    try {
      const res = await fetch(`${API_BASE}/api/blogs/admin/${confirmDeleteId}`, { method: 'DELETE', headers: authHeader() })
      if (res.ok) { setMsg({ text: 'Đã xoá bài viết', type: 'success' }); fetchBlogs(page) }
      else setMsg({ text: 'Xoá thất bại', type: 'error' })
    } catch { setMsg({ text: 'Lỗi kết nối', type: 'error' }) }
    finally { setShowConfirmDelete(false); setConfirmDeleteId(null) }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="font-display text-xl sm:text-2xl font-semibold">Quản Lý Blog</h2>
        <button onClick={openCreate} className="flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition hover:opacity-90 shrink-0" style={{ backgroundColor: 'var(--foreground)', color: 'var(--background)' }}>
          <Plus className="size-4" /> Thêm Bài Viết
        </button>
      </div>

      {msg.text && (
        <div className={`mb-4 rounded-xl px-4 py-3 text-sm ${msg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
          {msg.text}
        </div>
      )}

      {loading ? (
        <p className="text-center py-10 text-muted-foreground">Đang tải...</p>
      ) : (
        <div className="flex flex-col gap-3">
          {blogs.map(b => (
            <div key={b.id} className="flex items-center justify-between rounded-2xl border p-5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--card)' }}>
              <div className="flex items-center gap-4 flex-1 min-w-0 mr-4">
                {b.imageUrl ? (
                  <img src={b.imageUrl} alt={b.title} className="h-14 w-14 rounded-xl object-cover shrink-0" />
                ) : (
                  <div className="h-14 w-14 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: 'var(--sage-soft)' }}>📝</div>
                )}
                <div className="min-w-0">
                  <p className="font-semibold truncate">{b.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{b.authorName} · /{b.slug}</p>
                  <p className="text-sm mt-1 text-muted-foreground truncate">{b.summary}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${b.published ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {b.published ? 'Đã xuất bản' : 'Nháp'}
                </span>
                <button onClick={() => openEdit(b)} className="rounded-lg p-2 transition hover:bg-blue-50 hover:text-blue-600">
                  <Pencil className="size-4" />
                </button>
                <button onClick={() => handleDelete(b.id)} className="rounded-lg p-2 transition hover:bg-red-50 hover:text-red-600">
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>
          ))}
          {blogs.length === 0 && <p className="text-center py-10 text-muted-foreground">Chưa có bài viết nào</p>}
        </div>
      )}

      {/* Pagination */}
      <div className="flex items-center justify-center gap-3 mt-6">
        <button onClick={() => fetchBlogs(page - 1)} disabled={page === 0} className="rounded-full p-2 hover:bg-secondary disabled:opacity-40 transition">
          <ChevronLeft className="size-4" />
        </button>
        <span className="text-sm text-muted-foreground">Trang {page + 1} / {totalPages}</span>
        <button onClick={() => fetchBlogs(page + 1)} disabled={page >= totalPages - 1} className="rounded-full p-2 hover:bg-secondary disabled:opacity-40 transition">
          <ChevronRight className="size-4" />
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4" onClick={() => setShowModal(false)}>
          <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-card p-8 shadow-hover" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-xl font-semibold">{editing ? 'Sửa Bài Viết' : 'Thêm Bài Viết'}</h3>
              <button onClick={() => setShowModal(false)} className="rounded-full p-2 hover:bg-secondary"><X className="size-4" /></button>
            </div>
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Tiêu đề</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  className="w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-1 transition-all"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'transparent' }}
                  placeholder="Tiêu đề bài viết"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Tóm tắt (Summary)</label>
                <input
                  type="text"
                  value={form.summary}
                  onChange={e => setForm(f => ({ ...f, summary: e.target.value }))}
                  className="w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-1 transition-all"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'transparent' }}
                  placeholder="Tóm tắt ngắn về bài viết"
                />
              </div>

              <ImageUpload
                label="Ảnh bài viết"
                value={form.imageUrl}
                onChange={url => setForm(f => ({ ...f, imageUrl: url }))}
                entityId={editing?.id}
                uploadPath={`${API_BASE}/api/blogs/admin`}
                onFilePicked={setPendingImageFile}
              />

              <div>
                <label className="block text-sm font-medium mb-1.5">Nội dung</label>
                <textarea
                  value={form.content}
                  onChange={e => setForm(f => ({ ...f, content: e.target.value }))}
                  rows={8}
                  className="w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-1 transition-all resize-none"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'transparent' }}
                  placeholder="Nội dung bài viết..."
                />
              </div>

              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={e => setForm(f => ({ ...f, published: e.target.checked }))}
                    className="rounded border-gray-300"
                  />
                  <span className="text-sm font-medium">Xuất bản ngay</span>
                </label>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 rounded-full border py-2.5 text-sm font-medium hover:bg-secondary transition" style={{ borderColor: 'var(--border)' }}>Huỷ</button>
              <button onClick={handleSave} disabled={saving} className="flex-1 rounded-full py-2.5 text-sm font-medium transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: 'var(--foreground)', color: 'var(--background)' }}>
                {saving ? 'Đang lưu...' : (editing ? 'Cập nhật' : 'Tạo mới')}
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={showConfirmDelete}
        title="Xoá bài viết"
        message="Bạn có chắc muốn xoá bài viết này? Hành động này không thể hoàn tác."
        confirmText="Xoá"
        cancelText="Huỷ"
        isDangerous={true}
        onConfirm={confirmDelete}
        onCancel={() => { setShowConfirmDelete(false); setConfirmDeleteId(null) }}
      />
    </div>
  )
}

// ═════════════════════════════════════════════════════════════════════════════
// ORDER MANAGEMENT
// ═════════════════════════════════════════════════════════════════════════════
const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  PENDING: { label: 'Chờ xử lý', color: 'bg-yellow-50 text-yellow-700' },
  CONFIRMED: { label: 'Đã xác nhận', color: 'bg-blue-50 text-blue-700' },
  SHIPPING: { label: 'Đang giao', color: 'bg-purple-50 text-purple-700' },
  DELIVERED: { label: 'Đã giao', color: 'bg-green-50 text-green-700' },
  CANCELLED: { label: 'Đã huỷ', color: 'bg-red-50 text-red-600' },
}

function OrdersTab() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [msg, setMsg] = useState({ text: '', type: '' })
  const [showConfirmPaid, setShowConfirmPaid] = useState(false)
  const [confirmPaidId, setConfirmPaidId] = useState<string | null>(null)
  const [showConfirmDelete, setShowConfirmDelete] = useState(false)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)

  const fetchOrders = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/orders/admin/all`, { headers: authHeader() })
      const data = await res.json()
      setOrders(Array.isArray(data?.data) ? data.data : (data?.data?.content || []))
    } catch { setMsg({ text: 'Lỗi tải đơn hàng', type: 'error' }) }
    finally { setLoading(false) }
  }, [])

  const handleDelete = (id: string) => {
    setConfirmDeleteId(id)
    setShowConfirmDelete(true)
  }
  const confirmDelete = async () => {
    if (!confirmDeleteId) return
    try {
      const res = await fetch(`${API_BASE}/api/orders/admin/${confirmDeleteId}`, {
        method: 'DELETE',
        headers: authHeader()
      })
      if (res.ok) {
        setMsg({ text: 'Đã xoá đơn hàng', type: 'success' })
        fetchOrders()
      } else if (res.status === 400) {
        setMsg({ text: 'Không thể xoá đơn hàng này.', type: 'error' })
      } else {
        setMsg({ text: 'Xoá thất bại', type: 'error' })
      }
    } catch {
      setMsg({ text: 'Lỗi kết nối', type: 'error' })
    } finally {
      setShowConfirmDelete(false)
      setConfirmDeleteId(null)
    }
  }

  useEffect(() => { fetchOrders() }, [fetchOrders])

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`${API_BASE}/api/orders/admin/${id}/status?status=${newStatus}`, { method: 'PATCH', headers: authHeader() })
      if (res.ok) { setMsg({ text: 'Cập nhật trạng thái thành công', type: 'success' }); fetchOrders() }
      else setMsg({ text: 'Cập nhật thất bại', type: 'error' })
    } catch { setMsg({ text: 'Lỗi kết nối', type: 'error' }) }
  }

  const handleMarkPaid = (id: string) => {
    setConfirmPaidId(id)
    setShowConfirmPaid(true)
  }

  const confirmMarkPaid = async () => {
    if (!confirmPaidId) return
    try {
      const res = await fetch(`${API_BASE}/api/orders/admin/${confirmPaidId}/paid`, { method: 'PATCH', headers: authHeader() })
      if (res.ok) { setMsg({ text: 'Đã đánh dấu thanh toán', type: 'success' }); fetchOrders() }
      else setMsg({ text: 'Cập nhật thất bại', type: 'error' })
    } catch { setMsg({ text: 'Lỗi kết nối', type: 'error' }) }
    finally { setShowConfirmPaid(false); setConfirmPaidId(null) }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="font-display text-xl sm:text-2xl font-semibold">Quản Lý Đơn Hàng</h2>
        <button onClick={fetchOrders} className="rounded-full border px-4 py-2 text-sm hover:bg-secondary transition shrink-0 self-start sm:self-auto" style={{ borderColor: 'var(--border)' }}>
          Làm mới
        </button>
      </div>

      {msg.text && (
        <div className={`mb-4 rounded-xl px-4 py-3 text-sm ${msg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
          {msg.text}
        </div>
      )}

      {loading ? (
        <p className="text-center py-10 text-muted-foreground">Đang tải...</p>
      ) : orders.length === 0 ? (
        <p className="text-center py-10 text-muted-foreground">Chưa có đơn hàng nào</p>
      ) : (
        <div className="flex flex-col gap-3">
          {orders.map(o => {
            const status = STATUS_LABELS[o.status] || { label: o.status, color: 'bg-gray-100 text-gray-600' }
            const paymentLabel = o.paymentMethod === 'BANK_TRANSFER' ? 'Chuyển khoản' : o.paymentMethod === 'CASH' ? 'Tiền mặt' : o.paymentMethod
            return (
              <div key={o.id} className="rounded-2xl border overflow-hidden" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--card)' }}>
                {/* ── Header row ── */}
                <div
                  className="flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-secondary/30 transition"
                  onClick={() => setExpanded(expanded === o.id ? null : o.id)}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${status.color}`}>{status.label}</span>
                    <p className="text-sm font-semibold">#{o.orderCode || o.id.substring(0, 8).toUpperCase()}</p>
                    <p className="text-xs text-muted-foreground hidden md:block">{o.recipientName} · {o.recipientPhone} · {paymentLabel}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 ml-4">
                    <p className="font-semibold">{new Intl.NumberFormat('vi-VN').format(o.totalAmount)}₫</p>
                    <select
                      value={o.status}
                      onChange={e => { e.stopPropagation(); handleUpdateStatus(o.id, e.target.value); }}
                      onClick={e => e.stopPropagation()}
                      className="rounded-lg border px-2 py-1.5 text-xs focus:ring-1 focus:outline-none"
                    >
                      <option value="PENDING">Chờ xử lý</option>
                      <option value="CONFIRMED">Đã xác nhận</option>
                      <option value="SHIPPING">Đang giao</option>
                      <option value="DELIVERED">Đã giao</option>
                      <option value="CANCELLED">Đã huỷ</option>
                    </select>

                    {o.status !== 'CANCELLED' && o.paymentStatus !== 'PAID' && (
                      <button
                        onClick={e => { e.stopPropagation(); handleMarkPaid(o.id) }}
                        className="rounded-lg px-3 py-1.5 text-xs font-medium bg-green-50 text-green-700 hover:bg-green-100 transition border"
                      >
                        Xác nhận đã thanh toán
                      </button>
                    )}
                    <button
                        onClick={e => { e.stopPropagation(); handleDelete(o.id) }}
                        className="rounded-lg p-1.5 transition hover:bg-red-50 hover:text-red-600"
                        title="Xoá đơn hàng"
                    >
                      <Trash2 className="size-4" />
                    </button>
                    {o.paymentStatus === 'PAID' && (
                      <span className="rounded-lg px-3 py-1.5 text-xs font-medium bg-gray-100 text-gray-700 border">
                        Đã thanh toán
                      </span>
                    )}
                  </div>
                </div>

                {/* ── Note bar (always visible if note exists) ── */}
                {o.note && (
                  <div className="px-5 py-2 border-t text-xs" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--secondary)' }}>
                    <span className="font-bold">Ghi chú:</span> {o.note}
                  </div>
                )}

                {/* ── Expanded detail ── */}
                {expanded === o.id && (
                  <div className="border-t px-5 py-4" style={{ borderColor: 'var(--border)' }}>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-muted-foreground mb-4">
                      <div><span className="font-medium text-foreground block">Đặt lúc</span>{o.createdAt ? new Date(o.createdAt).toLocaleString('vi-VN') : '—'}</div>
                      <div><span className="font-medium text-foreground block">Người nhận</span>{o.recipientName}</div>
                      <div><span className="font-medium text-foreground block">SĐT</span>{o.recipientPhone}</div>
                      <div><span className="font-medium text-foreground block">Phương thức TT</span>{paymentLabel}</div>
                      <div className="col-span-2 md:col-span-4"><span className="font-medium text-foreground block">Địa chỉ</span>{o.shippingAddress}</div>
                    </div>
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-xs text-muted-foreground">
                          <th className="pb-2">Sản phẩm</th>
                          <th className="pb-2 text-right">SL</th>
                          <th className="pb-2 text-right">Đơn giá</th>
                        </tr>
                      </thead>
                      <tbody>
                        {o.items?.map((item, idx) => (
                          <tr key={idx} className="border-t" style={{ borderColor: 'var(--border)' }}>
                            <td className="py-2">{item.productName || item.comboName}</td>
                            <td className="py-2 text-right">{item.quantity}</td>
                            <td className="py-2 text-right">{new Intl.NumberFormat('vi-VN').format(item.unitPrice)}₫</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      <ConfirmModal
        isOpen={showConfirmPaid}
        title="Xác nhận thanh toán"
        message="Bạn có chắc đã nhận được tiền thanh toán cho đơn này?"
        confirmText="Xác nhận"
        cancelText="Huỷ"
        isDangerous={false}
        onConfirm={confirmMarkPaid}
        onCancel={() => { setShowConfirmPaid(false); setConfirmPaidId(null) }}
      />

      <ConfirmModal
          isOpen={showConfirmDelete}
          title="Xoá đơn hàng"
          message="Bạn có chắc muốn xoá đơn hàng này? Hành động này không thể hoàn tác."
          confirmText="Xoá"
          cancelText="Huỷ"
          isDangerous={true}
          onConfirm={confirmDelete}
          onCancel={() => { setShowConfirmDelete(false); setConfirmDeleteId(null) }}
      />
    </div>
  )
}

// ═════════════════════════════════════════════════════════════════════════════
// COMBO MANAGEMENT
// ═════════════════════════════════════════════════════════════════════════════
const emptyCombo = {
  name: '', description: '', price: '', imageUrl: ''
}

function CombosTab() {
  const [combos, setCombos] = useState<Combo[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Combo | null>(null)
  const [form, setForm] = useState<typeof emptyCombo>(emptyCombo)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState({ text: '', type: '' })
  const [pendingImageFile, setPendingImageFile] = useState<File | null>(null)
  const [showConfirmDelete, setShowConfirmDelete] = useState(false)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)

  // Product selection state
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([])
  const [productSearch, setProductSearch] = useState('')
  const [loadingProducts, setLoadingProducts] = useState(false)

  const fetchCombos = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/combos`)
      const data = await res.json()
      const items = Array.isArray(data?.data) ? data.data : (data?.data?.content || [])
      setCombos(items)
    } catch { setMsg({ text: 'Lỗi tải combo', type: 'error' }) }
    finally { setLoading(false) }
  }, [])

  const fetchAllProducts = useCallback(async () => {
    setLoadingProducts(true)
    try {
      // Fetch all products (large page size)
      const res = await fetch(`${API_BASE}/api/products?page=0&size=100`)
      const data = await res.json()
      setAllProducts(data?.data?.content || [])
    } catch { console.error('Error loading products') }
    finally { setLoadingProducts(false) }
  }, [])

  useEffect(() => { fetchCombos() }, [fetchCombos])

  const openCreate = () => {
    setEditing(null)
    setForm(emptyCombo)
    setPendingImageFile(null)
    setSelectedProductIds([])
    setProductSearch('')
    fetchAllProducts()
    setShowModal(true)
  }
  const openEdit = (c: Combo) => {
    setPendingImageFile(null)
    setEditing(c)
    setForm({
      name: c.name,
      description: c.description || '',
      price: String(c.price),
      imageUrl: c.imageUrl || '',
    })
    setSelectedProductIds(c.products?.map(p => p.id) || [])
    setProductSearch('')
    fetchAllProducts()
    setShowModal(true)
  }

  const handleSave = async () => {
    setSaving(true)
    setMsg({ text: '', type: '' })
    const body: Record<string, unknown> = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      productIds: selectedProductIds,
      imageUrl: form.imageUrl,
      giftSet: editing?.giftSet ?? false,
    }
    try {
      const apiUrl = editing ? `${API_BASE}/api/combos/${editing.id}` : `${API_BASE}/api/combos`
      const method = editing ? 'PUT' : 'POST'
      const res = await fetch(apiUrl, {
        method,
        headers: authHeader(),
        body: JSON.stringify(body)
      })
      if (res.ok) {
        const saved = await res.json()
        const savedId: string = saved?.data?.id || editing?.id || ''
        let imageUrl = form.imageUrl

        if (pendingImageFile && savedId) {
          try {
            imageUrl = await uploadImage(`${API_BASE}/api/combos/${savedId}/image`, pendingImageFile)
          } catch {
            setMsg({ text: 'Đã lưu combo nhưng upload ảnh thất bại', type: 'error' })
            setShowModal(false)
            fetchCombos()
            return
          }
          setPendingImageFile(null)
        }

        if (!editing && imageUrl && savedId) {
          await fetch(`${API_BASE}/api/combos/${savedId}`, {
            method: 'PUT',
            headers: authHeader(),
            body: JSON.stringify({ ...body, imageUrl }),
          })
        }

        setMsg({ text: editing ? 'Cập nhật combo thành công!' : 'Tạo combo thành công!', type: 'success' })
        setShowModal(false)
        fetchCombos()
      } else {
        const d = await res.json()
        setMsg({ text: d.message || `Lỗi ${res.status}: Không có quyền hoặc dữ liệu không hợp lệ`, type: 'error' })
      }
    } catch { setMsg({ text: 'Lỗi kết nối server', type: 'error' }) }
    finally { setSaving(false) }
  }

  const handleDelete = (id: string) => {
    setConfirmDeleteId(id)
    setShowConfirmDelete(true)
  }

  const confirmDelete = async () => {
    if (!confirmDeleteId) return
    try {
      const res = await fetch(`${API_BASE}/api/combos/${confirmDeleteId}`, { method: 'DELETE', headers: authHeader() })
      if (res.ok) { 
        setMsg({ text: 'Đã xoá combo', type: 'success' })
        fetchCombos() 
      } else if (res.status === 400) {
        setMsg({ text: 'Không thể xoá combo này vì đang được sử dụng (có trong đơn hàng/giỏ hàng).', type: 'error' })
      } else {
        setMsg({ text: 'Xoá thất bại', type: 'error' })
      }
    } catch { setMsg({ text: 'Lỗi kết nối', type: 'error' }) }
    finally { setShowConfirmDelete(false); setConfirmDeleteId(null) }
  }

  const toggleProduct = (id: string) => {
    setSelectedProductIds(prev =>
      prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
    )
  }

  const filteredProducts = allProducts.filter(p =>
    p.name.toLowerCase().includes(productSearch.toLowerCase())
  )

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="font-display text-xl sm:text-2xl font-semibold">Quản Lý Combo</h2>
        <button onClick={openCreate} className="flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition hover:opacity-90 shrink-0" style={{ backgroundColor: 'var(--foreground)', color: 'var(--background)' }}>
          <Plus className="size-4" /> Thêm Combo
        </button>
      </div>

      {msg.text && (
        <div className={`mb-4 rounded-xl px-4 py-3 text-sm ${msg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
          {msg.text}
        </div>
      )}

      {loading ? (
        <p className="text-center py-10 text-muted-foreground">Đang tải...</p>
      ) : (
        <div className="flex flex-col gap-3">
          {combos.map(c => (
            <div key={c.id} className="flex items-center justify-between rounded-2xl border p-5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--card)' }}>
              <div className="flex items-center gap-4 flex-1 min-w-0 mr-4">
                {c.imageUrl ? (
                  <img src={c.imageUrl} alt={c.name} className="h-14 w-14 rounded-xl object-cover shrink-0" />
                ) : (
                  <div className="h-14 w-14 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: 'var(--sage-soft)' }}>📦</div>
                )}
                <div className="min-w-0">
                  <p className="font-semibold truncate">{c.name}</p>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {new Intl.NumberFormat('vi-VN').format(c.price)}₫
                    {c.giftSet && <span className="ml-2 inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">🎁 Gift Set</span>}
                  </p>
                  {c.products && c.products.length > 0 && (
                    <p className="text-xs text-muted-foreground mt-1 truncate">
                      {c.products.map(p => p.name).join(', ')}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => openEdit(c)} className="rounded-lg p-2 transition hover:bg-blue-50 hover:text-blue-600">
                  <Pencil className="size-4" />
                </button>
                <button onClick={() => handleDelete(c.id)} className="rounded-lg p-2 transition hover:bg-red-50 hover:text-red-600">
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>
          ))}
          {combos.length === 0 && <p className="text-center py-10 text-muted-foreground">Chưa có combo nào</p>}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4" onClick={() => setShowModal(false)}>
          <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-card p-8 shadow-hover" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-xl font-semibold">{editing ? 'Sửa Combo' : 'Thêm Combo'}</h3>
              <button onClick={() => setShowModal(false)} className="rounded-full p-2 hover:bg-secondary"><X className="size-4" /></button>
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>Tên combo</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-1 transition-all"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'transparent' }}
                  placeholder="VD: Combo Nến Thơm Mùa Hè"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>Giá (VNĐ)</label>
                <input
                  type="number"
                  value={form.price}
                  onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
                  className="w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-1 transition-all"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'transparent' }}
                  placeholder="299000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>Mô tả</label>
                <textarea
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  rows={3}
                  className="w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-1 transition-all resize-none"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'transparent' }}
                  placeholder="Mô tả combo..."
                />
              </div>

              {/* Product Selection */}
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>
                  Chọn sản phẩm ({selectedProductIds.length} đã chọn)
                </label>

                {/* Search Input */}
                <div className="relative mb-3">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={productSearch}
                    onChange={e => setProductSearch(e.target.value)}
                    className="w-full rounded-xl border pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 transition-all"
                    style={{ borderColor: 'var(--border)', backgroundColor: 'transparent' }}
                    placeholder="Tìm sản phẩm..."
                  />
                </div>

                {/* Selected Products Tags */}
                {selectedProductIds.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {selectedProductIds.map(id => {
                      const prod = allProducts.find(p => p.id === id)
                      return prod ? (
                        <span
                          key={id}
                          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium cursor-pointer transition hover:opacity-70"
                          style={{ backgroundColor: 'var(--sage-soft)', color: 'rgba(26,21,16,0.8)' }}
                          onClick={() => toggleProduct(id)}
                        >
                          {prod.name}
                          <X className="size-3" />
                        </span>
                      ) : null
                    })}
                  </div>
                )}

                {/* Product List */}
                <div className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--border)', maxHeight: 200, overflowY: 'auto' }}>
                  {loadingProducts ? (
                    <div className="flex items-center justify-center py-6">
                      <Loader2 className="size-5 animate-spin text-muted-foreground" />
                    </div>
                  ) : filteredProducts.length === 0 ? (
                    <p className="text-center py-6 text-sm text-muted-foreground">Không tìm thấy sản phẩm</p>
                  ) : (
                    filteredProducts.map((p, idx) => {
                      const isSelected = selectedProductIds.includes(p.id)
                      return (
                        <div
                          key={p.id}
                          onClick={() => toggleProduct(p.id)}
                          className="flex items-center gap-3 px-3 py-2.5 cursor-pointer transition hover:bg-secondary/50"
                          style={{ borderTop: idx > 0 ? '1px solid var(--border)' : 'none', backgroundColor: isSelected ? 'var(--sage-soft)' : 'transparent' }}
                        >
                          <div
                            className="shrink-0 size-5 rounded-md border-2 flex items-center justify-center transition"
                            style={{ borderColor: isSelected ? 'var(--accent)' : 'var(--border)', backgroundColor: isSelected ? 'var(--accent)' : 'transparent' }}
                          >
                            {isSelected && <Check className="size-3 text-white" />}
                          </div>
                          {p.imageUrl ? (
                            <img src={p.imageUrl} alt={p.name} className="size-8 rounded-lg object-cover shrink-0" />
                          ) : (
                            <div className="size-8 rounded-lg flex items-center justify-center text-xs shrink-0" style={{ backgroundColor: 'var(--sage-soft)' }}>🕯️</div>
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{p.name}</p>
                            <p className="text-xs text-muted-foreground">{new Intl.NumberFormat('vi-VN').format(p.price)}₫</p>
                          </div>
                        </div>
                      )
                    })
                  )}
                </div>
              </div>

              <ImageUpload
                label="Ảnh combo"
                value={form.imageUrl}
                onChange={url => setForm(f => ({ ...f, imageUrl: url }))}
                entityId={editing?.id}
                uploadPath={`${API_BASE}/api/combos`}
                onFilePicked={setPendingImageFile}
              />
            </div>

            <div className="mt-6 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 rounded-full border py-2.5 text-sm font-medium hover:bg-secondary transition" style={{ borderColor: 'var(--border)' }}>
                Huỷ
              </button>
              <button onClick={handleSave} disabled={saving} className="flex-1 rounded-full py-2.5 text-sm font-medium transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: 'var(--foreground)', color: 'var(--background)' }}>
                {saving ? 'Đang lưu...' : (editing ? 'Cập nhật' : 'Tạo mới')}
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={showConfirmDelete}
        title="Xoá combo"
        message="Bạn có chắc muốn xoá combo này? Hành động này không thể hoàn tác."
        confirmText="Xoá"
        cancelText="Huỷ"
        isDangerous={true}
        onConfirm={confirmDelete}
        onCancel={() => { setShowConfirmDelete(false); setConfirmDeleteId(null) }}
      />
    </div>
  )
}

// ═════════════════════════════════════════════════════════════════════════════
// BANK INFO MANAGEMENT
// ═════════════════════════════════════════════════════════════════════════════
function BankInfoTab() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState({ text: '', type: '' })
  const [form, setForm] = useState({
    bankName: '', accountNumber: '', accountName: '', qrImageUrl: '', bankId: ''
  })

  useEffect(() => {
    fetch(`${API_BASE}/api/bank-info`, { headers: authHeader() })
      .then(r => r.json())
      .then(d => {
        if (d.data) {
          setForm({
            bankName: d.data.bankName || '',
            accountNumber: d.data.accountNumber || '',
            accountName: d.data.accountName || '',
            qrImageUrl: d.data.qrImageUrl || '',
            bankId: d.data.bankId || ''
          })
        }
      })
      .finally(() => setLoading(false))
  }, [])

  const handleSave = async () => {
    setSaving(true)
    setMsg({ text: '', type: '' })
    try {
      const res = await fetch(`${API_BASE}/api/bank-info`, {
        method: 'PUT',
        headers: authHeader(),
        body: JSON.stringify(form)
      })
      if (res.ok) setMsg({ text: 'Cập nhật thông tin ngân hàng thành công', type: 'success' })
      else setMsg({ text: 'Có lỗi xảy ra', type: 'error' })
    } catch {
      setMsg({ text: 'Lỗi kết nối', type: 'error' })
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p className="text-center py-10">Đang tải...</p>

  return (
    <div className="max-w-2xl">
      <h2 className="font-display text-2xl font-semibold mb-6">Thông Tin Ngân Hàng</h2>
      {msg.text && (
        <div className={`mb-6 rounded-xl px-4 py-3 text-sm ${msg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
          {msg.text}
        </div>
      )}
      <div className="bg-card rounded-2xl border p-6 space-y-5 shadow-sm" style={{ borderColor: 'var(--border)' }}>
        <div>
          <label className="block text-sm font-medium mb-1.5">Tên Ngân Hàng</label>
          <input type="text" value={form.bankName} onChange={e => setForm(f => ({ ...f, bankName: e.target.value }))} className="w-full rounded-xl border px-4 py-2.5 text-sm" placeholder="VD: Vietcombank, MBBank..." />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Số Tài Khoản</label>
          <input type="text" value={form.accountNumber} onChange={e => setForm(f => ({ ...f, accountNumber: e.target.value }))} className="w-full rounded-xl border px-4 py-2.5 text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Tên Chủ Tài Khoản</label>
          <input type="text" value={form.accountName} onChange={e => setForm(f => ({ ...f, accountName: e.target.value }))} className="w-full rounded-xl border px-4 py-2.5 text-sm uppercase" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Mã Ngân Hàng</label>
          <input type="text" value={form.bankId} onChange={e => setForm(f => ({ ...f, bankId: e.target.value }))} className="w-full rounded-xl border px-4 py-2.5 text-sm" />
        </div>
        {/* <ImageUpload
          label="Mã QR "
          value={form.qrImageUrl}
          onChange={url => setForm(f => ({ ...f, qrImageUrl: url }))}
          fixedUploadUrl={`${API_BASE}/api/bank-info/qr`}
        /> */}
        <button onClick={handleSave} disabled={saving} className="mt-4 rounded-full px-6 py-2.5 text-sm font-medium bg-foreground text-background transition hover:opacity-90 disabled:opacity-50">
          {saving ? 'Đang lưu...' : 'Lưu Thay Đổi'}
        </button>
      </div>
    </div>
  )
}


// ═════════════════════════════════════════════════════════════════════════════
// PROMOTIONS MANAGEMENT
// ═════════════════════════════════════════════════════════════════════════════
interface PromotionalRule {
  id: string
  name: string
  triggerComboId: string
  triggerComboName: string
  giftProductId: string
  giftProductName: string
  giftProductImageUrl: string
  giftQuantityPerCombo: number
  active: boolean
}

const emptyRule = {
  name: '',
  triggerComboId: '',
  giftProductId: '',
  giftQuantityPerCombo: '1',
  active: true,
}

function PromotionsTab() {
  const [rules, setRules] = useState<PromotionalRule[]>([])
  const [combos, setCombos] = useState<Combo[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<PromotionalRule | null>(null)
  const [form, setForm] = useState(emptyRule)
  const [saving, setSaving] = useState(false)
  const [togglingId, setTogglingId] = useState<string | null>(null)
  const [msg, setMsg] = useState({ text: '', type: '' })
  const [showConfirmDelete, setShowConfirmDelete] = useState(false)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)

  const fetchRules = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/promotions`, { headers: authHeader() })
      const data = await res.json()
      setRules(data?.data || [])
    } catch { setMsg({ text: 'Lỗi tải khuyến mãi', type: 'error' }) }
    finally { setLoading(false) }
  }, [])

  // Need combos + products for the dropdowns in the create/edit modal
  useEffect(() => {
    fetchRules()
    fetch(`${API_BASE}/api/combos`).then(r => r.json()).then(d => {
      const items = Array.isArray(d?.data) ? d.data : (d?.data?.content || [])
      setCombos(items)
    })
    fetch(`${API_BASE}/api/products?size=100`).then(r => r.json()).then(d => {
      setProducts(d?.data?.content || [])
    })
  }, [fetchRules])

  const openCreate = () => {
    setEditing(null)
    setForm(emptyRule)
    setShowModal(true)
  }

  const openEdit = (rule: PromotionalRule) => {
    setEditing(rule)
    setForm({
      name: rule.name,
      triggerComboId: rule.triggerComboId,
      giftProductId: rule.giftProductId,
      giftQuantityPerCombo: String(rule.giftQuantityPerCombo),
      active: rule.active,
    })
    setShowModal(true)
  }

  const handleSave = async () => {
    setSaving(true)
    setMsg({ text: '', type: '' })
    const body = {
      name: form.name,
      triggerComboId: form.triggerComboId,
      giftProductId: form.giftProductId,
      giftQuantityPerCombo: Number(form.giftQuantityPerCombo),
      active: form.active,
    }
    try {
      const url = editing
          ? `${API_BASE}/api/promotions/${editing.id}`
          : `${API_BASE}/api/promotions`
      const method = editing ? 'PUT' : 'POST'
      const res = await fetch(url, { method, headers: authHeader(), body: JSON.stringify(body) })
      if (res.ok) {
        setMsg({ text: editing ? 'Cập nhật thành công!' : 'Tạo khuyến mãi thành công!', type: 'success' })
        setShowModal(false)
        fetchRules()
      } else {
        const d = await res.json()
        setMsg({ text: d.message || 'Có lỗi xảy ra', type: 'error' })
      }
    } catch { setMsg({ text: 'Lỗi kết nối server', type: 'error' }) }
    finally { setSaving(false) }
  }

  const toggleActive = async (rule: PromotionalRule) => {
    setTogglingId(rule.id)
    try {
      const res = await fetch(
          `${API_BASE}/api/promotions/${rule.id}/active?value=${!rule.active}`,
          { method: 'PATCH', headers: authHeader() }
      )
      if (res.ok) fetchRules()
      else setMsg({ text: 'Cập nhật thất bại', type: 'error' })
    } catch { setMsg({ text: 'Lỗi kết nối', type: 'error' }) }
    finally { setTogglingId(null) }
  }

  const confirmDelete = async () => {
    if (!confirmDeleteId) return
    try {
      const res = await fetch(`${API_BASE}/api/promotions/${confirmDeleteId}`, {
        method: 'DELETE', headers: authHeader()
      })
      if (res.ok) { setMsg({ text: 'Đã xoá khuyến mãi', type: 'success' }); fetchRules() }
      else setMsg({ text: 'Xoá thất bại', type: 'error' })
    } catch { setMsg({ text: 'Lỗi kết nối', type: 'error' }) }
    finally { setShowConfirmDelete(false); setConfirmDeleteId(null) }
  }

  if (loading) return <p className="text-center py-10 text-muted-foreground">Đang tải...</p>

  return (
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="font-display text-xl sm:text-2xl font-semibold">Quản Lý Khuyến Mãi</h2>
          <button
              onClick={openCreate}
              className="flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition hover:opacity-90 shrink-0"
              style={{ backgroundColor: 'var(--foreground)', color: 'var(--background)' }}
          >
            <Plus className="size-4" /> Thêm Khuyến Mãi
          </button>
        </div>

        {msg.text && (
            <div className={`mb-4 rounded-xl px-4 py-3 text-sm ${msg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
              {msg.text}
            </div>
        )}

        <div className="flex flex-col gap-4">
          {rules.map(rule => (
              <div key={rule.id} className="rounded-2xl border bg-card p-6 shadow-sm" style={{ borderColor: 'var(--border)' }}>
                <div className="flex items-start justify-between gap-4">

                  {/* Gift product image + info */}
                  <div className="flex items-center gap-4 min-w-0">
                    {rule.giftProductImageUrl ? (
                        <img src={rule.giftProductImageUrl} alt={rule.giftProductName}
                             className="size-14 rounded-xl object-cover shrink-0" />
                    ) : (
                        <div className="size-14 rounded-xl flex items-center justify-center text-xl shrink-0"
                             style={{ backgroundColor: 'var(--sage-soft)' }}>🎁</div>
                    )}
                    <div className="min-w-0">
                      <p className="font-medium text-base truncate">{rule.name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Mua <span className="font-medium text-foreground">{rule.triggerComboName}</span>
                        {' → '}tặng <span className="font-medium text-foreground">
                      {rule.giftProductName} ×{rule.giftQuantityPerCombo}
                    </span>
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    {/* Active toggle */}
                    <button
                        onClick={() => toggleActive(rule)}
                        disabled={togglingId === rule.id}
                        className="rounded-full px-3 py-1.5 text-xs font-semibold transition"
                        style={{
                          backgroundColor: rule.active ? '#dcfce7' : 'var(--sage-soft)',
                          color: rule.active ? '#16a34a' : 'rgba(26,21,16,0.5)',
                        }}
                    >
                      {togglingId === rule.id ? '...' : rule.active ? '● Đang chạy' : '○ Tắt'}
                    </button>
                    <button onClick={() => openEdit(rule)}
                            className="rounded-full p-2 hover:bg-secondary transition">
                      <Pencil className="size-4" />
                    </button>
                    <button
                        onClick={() => { setConfirmDeleteId(rule.id); setShowConfirmDelete(true) }}
                        className="rounded-full p-2 hover:bg-red-50 hover:text-red-600 transition">
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              </div>
          ))}

          {rules.length === 0 && (
              <p className="text-center py-16 text-muted-foreground text-sm">Không có khuyến mãi nào.</p>
          )}
        </div>

        {/* Create / Edit Modal */}
        {showModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
                 onClick={() => setShowModal(false)}>
              <div className="w-full max-w-md rounded-3xl bg-card p-8 shadow-hover"
                   onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display text-xl font-semibold">
                    {editing ? 'Sửa Khuyến Mãi' : 'Thêm Khuyến Mãi'}
                  </h3>
                  <button onClick={() => setShowModal(false)} className="rounded-full p-2 hover:bg-secondary">
                    <X className="size-4" />
                  </button>
                </div>

                <div className="flex flex-col gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>
                      Tên khuyến mãi
                    </label>
                    <input
                        type="text"
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        className="w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-1"
                        style={{ borderColor: 'var(--border)', backgroundColor: 'transparent' }}
                        placeholder="VD: Tặng tealight khi mua Combo Mộc Trà"
                    />
                  </div>

                  {/* Trigger combo */}
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>
                      Combo kích hoạt
                    </label>
                    <select
                        value={form.triggerComboId}
                        onChange={e => setForm(f => ({ ...f, triggerComboId: e.target.value }))}
                        className="w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-1"
                        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--card)' }}
                    >
                      <option value="">-- Chọn combo --</option>
                      {combos.map(c => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Gift product */}
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>
                      Sản phẩm tặng kèm
                    </label>
                    <select
                        value={form.giftProductId}
                        onChange={e => setForm(f => ({ ...f, giftProductId: e.target.value }))}
                        className="w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-1"
                        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--card)' }}
                    >
                      <option value="">-- Chọn sản phẩm --</option>
                      {products.map(p => (
                          <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Quantity */}
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: 'rgba(26,21,16,0.8)' }}>
                      Số lượng tặng (mỗi combo)
                    </label>
                    <input
                        type="number"
                        min={1}
                        value={form.giftQuantityPerCombo}
                        onChange={e => setForm(f => ({ ...f, giftQuantityPerCombo: e.target.value }))}
                        className="w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-1"
                        style={{ borderColor: 'var(--border)', backgroundColor: 'transparent' }}
                    />
                  </div>

                  {/* Active toggle */}
                  <label className="flex items-center gap-3 cursor-pointer">
                    <div
                        onClick={() => setForm(f => ({ ...f, active: !f.active }))}
                        className="relative w-10 h-6 rounded-full transition-colors"
                        style={{ backgroundColor: form.active ? 'var(--accent)' : 'var(--border)' }}
                    >
                      <div className="absolute top-1 left-1 size-4 rounded-full bg-white transition-transform"
                           style={{ transform: form.active ? 'translateX(16px)' : 'translateX(0)' }} />
                    </div>
                    <span className="text-sm font-medium">
                  {form.active ? 'Đang kích hoạt' : 'Tắt'}
                </span>
                  </label>
                </div>

                <div className="mt-6 flex gap-3">
                  <button onClick={() => setShowModal(false)}
                          className="flex-1 rounded-full border py-2.5 text-sm font-medium hover:bg-secondary transition"
                          style={{ borderColor: 'var(--border)' }}>
                    Huỷ
                  </button>
                  <button onClick={handleSave} disabled={saving}
                          className="flex-1 rounded-full py-2.5 text-sm font-medium transition hover:opacity-90 disabled:opacity-50"
                          style={{ backgroundColor: 'var(--foreground)', color: 'var(--background)' }}>
                    {saving ? 'Đang lưu...' : editing ? 'Cập nhật' : 'Tạo mới'}
                  </button>
                </div>
              </div>
            </div>
        )}

        <ConfirmModal
            isOpen={showConfirmDelete}
            title="Xoá khuyến mãi"
            message="Bạn có chắc muốn xoá khuyến mãi này?"
            confirmText="Xoá"
            cancelText="Huỷ"
            isDangerous={true}
            onConfirm={confirmDelete}
            onCancel={() => { setShowConfirmDelete(false); setConfirmDeleteId(null) }}
        />
      </div>
  )
}

// ═════════════════════════════════════════════════════════════════════════════
// ADMIN PAGE SHELL
// ═════════════════════════════════════════════════════════════════════════════
const TABS = [
  { id: 'products', label: 'Sản Phẩm', icon: Package },
  { id: 'combos', label: 'Combo', icon: Layers },
  { id: 'blogs', label: 'Blog', icon: FileText },
  { id: 'orders', label: 'Đơn Hàng', icon: ShoppingCart },
  { id: 'bankInfo', label: 'Ngân Hàng', icon: Banknote },
  { id: 'promotions', label: 'Khuyến Mãi', icon: Gift },
]

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('products')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const role = localStorage.getItem('userRole')
    const token = localStorage.getItem('token')
    if (!token || role !== 'ROLE_ADMIN') {
      navigate('/')
    }
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userName')
    localStorage.removeItem('userRole')
    window.location.href = '/'
  }

  const userName = localStorage.getItem('userName') || 'Admin'
  const activeTabLabel = TABS.find(t => t.id === activeTab)?.label ?? 'Admin'

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId)
    setSidebarOpen(false)
  }

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: 'var(--background)' }}>
      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-30 bg-black/40 transition-opacity duration-300 md:hidden ${sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <aside
        className={`admin-sidebar fixed left-0 top-0 h-screen w-64 flex flex-col border-r overflow-y-auto z-40 ${sidebarOpen ? 'is-open' : ''}`}
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--card)' }}
      >
        <div className="px-6 py-6 border-b" style={{ borderColor: 'var(--border)' }}>
          <Link to="/" onClick={() => setSidebarOpen(false)}>
            <img src={logoImg} alt="Du Hương" className="h-10 w-auto object-contain mix-blend-multiply transition hover:opacity-80" />
          </Link>
          <p className="text-xs mt-2 text-muted-foreground">Bảng điều khiển Admin</p>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          {TABS.map(tab => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className="w-full flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition mb-1"
                style={{
                  backgroundColor: active ? 'var(--sage-soft)' : 'transparent',
                  color: active ? 'var(--accent)' : 'rgba(26,21,16,0.7)',
                }}
              >
                <Icon className="size-4" />
                {tab.label}
              </button>
            )
          })}
        </nav>

        <div className="p-4 border-t" style={{ borderColor: 'var(--border)' }}>
          <div className="rounded-xl p-3" style={{ backgroundColor: 'var(--sage-soft)' }}>
            <p className="text-sm font-medium truncate">{userName}</p>
            <p className="text-xs text-muted-foreground">Quản trị viên</p>
          </div>
          <button
            onClick={handleLogout}
            className="mt-3 w-full rounded-xl px-4 py-2.5 text-sm font-medium transition hover:bg-red-50 hover:text-red-600"
            style={{ color: 'rgba(26,21,16,0.7)' }}
          >
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="admin-main flex-1 flex flex-col min-w-0">
        {/* Mobile top bar */}
        <header
          className="sticky top-0 z-20 flex items-center gap-3 px-4 py-3 border-b md:hidden"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--card)' }}
        >
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-2 transition hover:bg-secondary"
            aria-label="Mở menu"
          >
            <Menu className="size-5" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-muted-foreground">Admin</p>
            <p className="text-sm font-medium truncate">{activeTabLabel}</p>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-8">
          {activeTab === 'products' && <ProductsTab />}
          {activeTab === 'combos' && <CombosTab />}
          {activeTab === 'blogs' && <BlogsTab />}
          {activeTab === 'orders' && <OrdersTab />}
          {activeTab === 'bankInfo' && <BankInfoTab />}
          {activeTab === 'promotions' && <PromotionsTab />}
        </main>
      </div>
    </div>
  )
}
