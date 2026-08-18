import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { API_BASE } from '@/lib/config'

interface BlogDetail {
  title: string
  authorName: string
  content: string
  imageUrl: string
}

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost] = useState<BlogDetail | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/blogs/${slug}`)
        const data = await res.json()
        const p = data.data || data
        if (p && p.title) {
          setPost({
            title: p.title,
            authorName: p.authorName || 'Ẩn danh',
            content: p.content || '',
            imageUrl: p.imageUrl || ''
          })
        }
      } catch (error) {
        console.error('Error fetching blog details:', error)
      } finally {
        setLoading(false)
      }
    }

    if (slug) {
      fetchBlog()
    }
  }, [slug])

  if (loading) {
    return (
      <main className="flex-1 flex items-center justify-center py-24">
        <p className="font-display text-xl text-muted-foreground">Đang tải bài viết...</p>
      </main>
    )
  }

  if (!post) {
    return (
      <main className="flex-1 flex items-center justify-center py-24">
        <div className="text-center">
          <h1 className="font-display text-3xl font-medium">Bài viết không tìm thấy</h1>
          <Link
            to="/blog"
            className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition hover:opacity-90"
            style={{ backgroundColor: 'var(--foreground)', color: 'var(--background)' }}
          >
            <ArrowLeft className="size-4" /> Quay lại blog
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="flex-1 bg-white" style={{ paddingTop: '96px' }}>
      {/* Split Layout: image fixed left, content scrollable right */}
      <div className="md:flex" style={{ minHeight: 'calc(100vh - 96px)' }}>

        {/* LEFT — Sticky Image (1/3) */}
        <div className="hidden md:block" style={{ width: '35%', flexShrink: 0, position: 'relative' }}>
          <div style={{
            position: 'sticky',
            top: '96px',
            height: 'calc(100vh - 100px)',
            overflow: 'hidden',
            backgroundColor: '#f3f4f6'
          }}>
            {post.imageUrl ? (
              <img
                src={post.imageUrl}
                alt={post.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f5e6d3 0%, #ede0d0 50%, #e8d5be 100%)' }}>
                <span style={{ fontSize: '4rem', opacity: 0.3 }}>🕯️</span>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT — Scrollable Content (2/3) */}
        <div className="flex-1 overflow-y-auto">
          <article className="px-10 py-16 animate-fade-in-up" style={{ maxWidth: '800px' }}>

            {/* Back link */}
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-gray-400 hover:text-black transition-colors mb-12"
            >
              <ArrowLeft className="size-3" /> Quay Lại Blog
            </Link>

            {/* Title */}
            <h1 className="font-cormorant text-4xl md:text-5xl lg:text-6xl font-medium leading-tight mb-6">
              {post.title}
            </h1>

            <p className="text-[11px] uppercase tracking-[0.2em] text-gray-400 mb-12 pb-12 border-b border-gray-100">
              Đăng bởi <span className="font-bold text-black">{post.authorName}</span>
            </p>

            {/* Mobile image */}
            {post.imageUrl && (
              <div className="md:hidden mb-10 aspect-[16/9] overflow-hidden bg-gray-100">
                <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
              </div>
            )}

            {/* Content */}
            <div className="text-[15px] leading-[2.2] text-gray-600">
              {post.content.split('\n').map((line, i) => {
                if (line.startsWith('## ')) {
                  return <h2 key={i} className="mt-14 mb-5 font-cormorant text-3xl text-black leading-snug">{line.replace('## ', '')}</h2>
                }
                if (line.startsWith('### ')) {
                  return <h3 key={i} className="mt-8 mb-3 font-cormorant text-xl text-black">{line.replace('### ', '')}</h3>
                }
                if (line.startsWith('- ')) {
                  return <li key={i} className="ml-6 list-disc mb-2 pl-2">{line.replace('- ', '')}</li>
                }
                if (line.trim() === '') return <div key={i} className="h-5"></div>
                return <p key={i} className="mb-5">{line}</p>
              })}
            </div>


          </article>
        </div>
      </div>
    </main>
  )
}
