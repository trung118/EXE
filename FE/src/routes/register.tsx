import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { API_BASE } from "@/lib/config"

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch(`${API_BASE}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      })
      const data = await res.json()

      if (res.ok && data.success) {
        if (data.data?.token) {
          localStorage.setItem('token', data.data.token)
          localStorage.setItem('userName', data.data.name || name)
          window.dispatchEvent(new Event('auth-change'))
          navigate('/')
        } else {
          navigate('/login')
        }
      } else {
        setError(data.message || 'Đăng ký thất bại. Email có thể đã được sử dụng.')
      }
    } catch (err) {
      setError('Đã có lỗi xảy ra, vui lòng thử lại sau')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex-1 flex min-h-screen pt-20" style={{ backgroundColor: '#FFF8F0' }}>
      {/* Left side: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 md:p-24 animate-fade-in-up">
        <div className="w-full max-w-md">
          <div className="text-center mb-12">
            <h1 className="font-cormorant text-4xl md:text-5xl font-medium mb-4" style={{ color: '#C0392B' }}>Đăng Ký</h1>
            <p className="text-xs text-gray-500 tracking-[0.2em] uppercase">Tạo tài khoản mới</p>
          </div>

          {error && <p className="mb-6 text-xs uppercase tracking-widest text-red-500 text-center bg-red-50 py-3">{error}</p>}

          <form onSubmit={handleRegister} className="flex flex-col gap-8">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-3 text-gray-500">Họ Và Tên</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full border-b border-gray-300 bg-transparent py-2 text-sm transition-colors focus:border-[#C0392B]"
                style={{ outline: 'none', boxShadow: 'none' }}
                placeholder="Nhập tên của bạn"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-3 text-gray-500">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full border-b border-gray-300 bg-transparent py-2 text-sm transition-colors focus:border-[#C0392B]"
                style={{ outline: 'none', boxShadow: 'none' }}
                placeholder="Nhập email của bạn"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-3 text-gray-500">Mật Khẩu</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full border-b border-gray-300 bg-transparent py-2 text-sm transition-colors focus:border-[#C0392B]"
                style={{ outline: 'none', boxShadow: 'none' }}
                placeholder="Nhập mật khẩu (từ 6 ký tự)"
                required
                minLength={6}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-4 w-full text-white py-4 text-xs font-bold uppercase tracking-[0.2em] transition-opacity hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: '#C0392B' }}
            >
              {loading ? 'Đang Xử Lý...' : 'Đăng Ký'}
            </button>
          </form>

          <p className="mt-12 text-center text-[11px] tracking-widest uppercase text-gray-500">
            Đã có tài khoản?{' '}
            <Link to="/login" className="font-bold border-b pb-0.5 hover:opacity-70 transition-opacity" style={{ color: '#C0392B', borderColor: '#C0392B' }}>
              Đăng nhập
            </Link>
          </p>
        </div>
      </div>

      {/* Right side: Image (opposing side from login) */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden bg-gray-100">
        <img 
          src="https://images.unsplash.com/photo-1596433809252-260c27459bea?q=80&w=1500&auto=format&fit=crop" 
          alt="Luxury Candles" 
          className="absolute inset-0 w-full h-full object-cover animate-fade-in"
          style={{ animationDuration: '1.5s' }}
        />
      </div>
    </main>
  )
}
