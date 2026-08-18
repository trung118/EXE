import { useState, useEffect } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { API_BASE } from '@/lib/config'

const questions = [
  {
    id: 1,
    question: 'Bạn thường thư giãn như thế nào?',
    options: [
      { value: 'wood', label: 'Thiền định, yoga', icon: '🪵' },
      { value: 'floral', label: 'Đọc sách, nhạc nhẹ', icon: '🌸' },
      { value: 'citrus', label: 'Tập thể dục, năng động', icon: '🍊' },
      { value: 'ocean', label: 'Tắm biển, dạo phố', icon: '🌊' },
    ],
  },
  {
    id: 2,
    question: 'Không gian nào bạn muốn thắp nến?',
    options: [
      { value: 'wood', label: 'Phòng tắm spa tại nhà', icon: '🪵' },
      { value: 'floral', label: 'Phòng ngủ', icon: '🌸' },
      { value: 'citrus', label: 'Phòng khách làm việc', icon: '🍊' },
      { value: 'ocean', label: 'Bữa ăn gia đình', icon: '🌊' },
    ],
  },
  {
    id: 3,
    question: 'Bạn thích mùi hương như thế nào?',
    options: [
      { value: 'wood', label: 'Trầm ấm, gỗ tự nhiên', icon: '🪵' },
      { value: 'floral', label: 'Hoa tươi, nhẹ nhàng', icon: '🌸' },
      { value: 'citrus', label: 'Tươi mát, tràn đầy năng lượng', icon: '🍊' },
      { value: 'ocean', label: 'Mát mẻ, trong lành', icon: '🌊' },
    ],
  },
]

export default function QuizPage() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [resultProduct, setResultProduct] = useState<any | null>(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/products?size=100`)
        const data = await res.json()
        setProducts(data?.data?.content || [])
      } catch (error) {
        console.error('Error fetching products for quiz:', error)
      }
    }
    fetchProducts()
  }, [])

  const handleAnswer = (value: string) => {
    const newAnswers = [...answers, value]
    setAnswers(newAnswers)

    if (step < questions.length - 1) {
      setStep(step + 1)
    } else {
      // Logic to match products based on usageContext
      if (products.length === 0) return

      const selectedLabels = newAnswers.map((val, idx) => {
        return questions[idx].options.find(o => o.value === val)?.label || ''
      }).join(' ')

      const keywords = selectedLabels.toLowerCase()
        .replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "")
        .split(/\s+/)
        .filter(w => w.length > 2)

      let bestMatch = products[0]
      let maxScore = -1

      for (const p of products) {
        let score = 0
        const usageContext = (p.scentProfile?.usageContext || '').toLowerCase()
        const moodDesc = (p.scentProfile?.moodDescription || '').toLowerCase()
        const desc = (p.description || '').toLowerCase()
        const category = (p.categoryName || '').toLowerCase()

        const targetText = `${usageContext} ${moodDesc} ${desc} ${category}`

        for (const kw of keywords) {
          if (targetText.includes(kw)) {
            score++
          }
        }

        if (score > maxScore) {
          maxScore = score
          bestMatch = p
        }
      }

      setResultProduct(bestMatch)
    }
  }

  const reset = () => {
    setStep(0)
    setAnswers([])
    setResultProduct(null)
  }

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-2xl px-5 py-24 md:px-8">
        {!resultProduct ? (
          <>
            {/* Progress */}
            <div className="mb-8">
              <div className="flex gap-2 mb-2">
                {questions.map((_, i) => (
                  <div
                    key={i}
                    className="h-1 flex-1 rounded-full transition-all duration-300"
                    style={{ backgroundColor: i <= step ? 'var(--accent)' : 'var(--border)' }}
                  />
                ))}
              </div>
              <p className="text-xs text-muted-foreground">Câu {step + 1}/{questions.length}</p>
            </div>

            <div className="text-center mb-10">
              <p className="font-serif-italic" style={{ color: 'var(--accent)' }}>Tìm Mùi Hương</p>
              <h1 className="mt-2 font-display text-3xl font-medium md:text-4xl">
                {questions[step].question}
              </h1>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {questions[step].options.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => handleAnswer(opt.value)}
                  className="rounded-2xl p-6 text-left transition hover:shadow-hover border"
                  style={{
                    backgroundColor: 'var(--card)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <span className="text-2xl">{opt.icon}</span>
                  <p className="mt-3 font-medium">{opt.label}</p>
                </button>
              ))}
            </div>
          </>
        ) : (
          /* Result */
          <div className="text-center animate-fade-in">
            <p className="font-serif-italic" style={{ color: 'var(--accent)' }}>Kết quả</p>
            <h1 className="mt-2 font-display text-3xl font-medium md:text-4xl">
              Mùi Hương Dành Cho Bạn
            </h1>

            <div
              className="mt-8 rounded-3xl p-8 shadow-soft"
              style={{ backgroundColor: 'var(--sage-soft)' }}
            >
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(26,21,16,0.8)' }}>
                Dựa trên lựa chọn của bạn, chúng tôi thấy mùi hương này rất phù hợp với sản phẩm: 
                {/* <span className="font-medium italic"> {resultProduct.scentProfile?.usageContext || 'thư giãn và làm mới không gian'}</span> */}
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold text-accent">
                {resultProduct.name}
              </h2>
              {resultProduct.imageUrl && (
                <div className="mt-6 aspect-video overflow-hidden rounded-2xl mx-auto max-w-sm">
                  <img src={resultProduct.imageUrl} alt={resultProduct.name} className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                to={`/shop/${resultProduct.id}`}
                className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition hover:opacity-90"
                style={{ backgroundColor: 'var(--foreground)', color: 'var(--background)' }}
              >
                Xem Chi Tiết Sản Phẩm <ArrowRight className="size-4" aria-hidden />
              </Link>
              <button
                onClick={reset}
                className="rounded-full border px-7 py-3.5 text-sm font-medium transition hover:bg-secondary"
                style={{ borderColor: 'var(--border)' }}
              >
                Làm Lại
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
