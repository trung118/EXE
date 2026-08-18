import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '@/components/Reveal'
import { ChevronRight } from 'lucide-react'
import { API_BASE } from '@/lib/config'

const BRAND_RED = '#C0392B'

interface BlogPost {
  id: string
  slug: string
  title: string
  summary: string
  imageUrl: string
}

export default function BlogIndexPage() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/blogs`)
        const data = await res.json()
        const items = data?.data?.content || []
        
        setPosts(items)
      } catch (error) {
        console.error('Error fetching blogs:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchBlogs()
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
            <span style={{ color: BRAND_RED }}>Blog</span>
          </nav>

          <div className="text-center">
            <h1 className="font-cormorant text-5xl md:text-6xl font-medium mb-4" style={{ color: BRAND_RED }}>
              Blog
            </h1>
            <p className="max-w-lg mx-auto text-sm md:text-base font-light" style={{ color: 'rgba(26,21,16,0.7)' }}>
              Kiến thức về nến, hướng dẫn sử dụng và cảm hứng sống chậm
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1600px] px-6 md:px-12 py-16">
        {loading ? (
          <div className="py-24 text-center" style={{ color: 'rgba(26,21,16,0.5)' }}>
            <p className="text-sm uppercase tracking-widest">Đang tải bài viết...</p>
          </div>
        ) : (
          <div className="grid gap-10 md:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.id} delay={i * 100}>
                <article className="group flex flex-col h-full">
                  {post.imageUrl && (
                    <Link to={`/blog/${post.slug}`} className="mb-4 overflow-hidden bg-gray-100 aspect-[2/2] block">
                      <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover transition duration-700 group-hover:scale-105" />
                    </Link>
                  )}
                  <Link to={`/blog/${post.slug}`}>
                    <h2 className="font-display text-2xl font-normal leading-tight transition hover:text-[#C0392B]">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="mt-3 text-sm flex-1" style={{ color: 'rgba(26,21,16,0.6)' }}>
                    {post.summary}
                  </p>
                  <div className="mt-5">
                    <Link
                      to={`/blog/${post.slug}`}
                      className="text-[13px] font-semibold uppercase tracking-widest border-b border-black pb-1 hover:opacity-60 transition-opacity"
                    >
                      Đọc Thêm
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}

            {posts.length === 0 && (
              <div className="col-span-full py-12 text-center" style={{ color: 'rgba(26,21,16,0.5)' }}>
                <p className="font-display text-xl">Chưa có bài viết nào.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  )
}