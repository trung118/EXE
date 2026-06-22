import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ShoppingBag, User, ChevronDown, Package, LogOut, LayoutDashboard } from 'lucide-react'
import { useCart } from '@/store/cart'
import logoImg from '@/assets/LOGO (1)-Photoroom.png'

const navLinks = [
  { href: '/shop', label: 'Sản Phẩm' },
  { href: '/quiz', label: 'Tìm Mùi Hương' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'Câu Chuyện' },
]

const BRAND_RED = '#B5281C'
const HEADER_BG = '#ffffff'   

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserName] = useState('')
  const [userRole, setUserRole] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const { count, openCart } = useCart()
  const location = useLocation()
  const dropdownRef = useRef<HTMLDivElement>(null)

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })

    const token = localStorage.getItem('token')
    const name = localStorage.getItem('userName')
    const role = localStorage.getItem('userRole')
    if (token) {
      setIsLoggedIn(true)
      setUserName(name || 'Tài khoản')
      setUserRole(role || '')
    }

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userName')
    localStorage.removeItem('userRole')
    setIsLoggedIn(false)
    setUserName('')
    setUserRole('')
    setDropdownOpen(false)
    window.location.href = '/'
  }

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'shadow-md' : ''}`}
        style={{ backgroundColor: isAuthPage ? '#FFFFFF' : HEADER_BG }}
      >
<div className="mx-auto flex h-[80px] max-w-[1600px] items-center justify-between px-6 md:px-10">

          {isAuthPage ? (
            <div className="flex-1 flex justify-center items-center">
              <Link to="/">
                <img
                  src={logoImg}
                  alt="Du Hương - Scent of Lifestyle"
                  className="h-35 w-auto object-contain"
                />
              </Link>
            </div>
          ) : (
            <>
              {/* Left — Logo*/}
              <div className="flex items-center" style={{ minWidth: '140px' }}>
                <Link to="/">
                  <img
                    src={logoImg}
                    alt="Du Hương - Scent of Lifestyle"
                    className="w-auto object-contain"
                    style={{ height: '150px' }}
                  />
                </Link>
              </div>

              {/* Center — Navigation: căn giữa tuyệt đối */}
              <nav
                className="hidden md:flex items-center gap-9"
                style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}
              >
                {navLinks.map(link => {
                  const isActive = location.pathname.startsWith(link.href)
                  return (
                    <Link
                      key={link.href}
                      to={link.href}
                      style={{
                        fontSize: '13px',
                        fontWeight: 400,
                        color: BRAND_RED,
                        textDecoration: 'none',
                        letterSpacing: '0.03em',
                        opacity: isActive ? 1 : 0.9,
                        borderBottom: isActive ? `1.5px solid ${BRAND_RED}` : '1.5px solid transparent',
                        paddingBottom: '2px',
                        transition: 'opacity 0.2s',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                      onMouseLeave={e => (e.currentTarget.style.opacity = isActive ? '1' : '0.9')}
                    >
                      {link.label}
                    </Link>
                  )
                })}
              </nav>

              {/* Right — User + Cart */}
              <div className="flex items-center gap-5" style={{ minWidth: '140px', justifyContent: 'flex-end' }}>

                {/* User icon with dropdown */}
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => {
                      if (!isLoggedIn) {
                        window.location.href = '/login'
                      } else {
                        setDropdownOpen(prev => !prev)
                      }
                    }}
                    className="flex items-center gap-1"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: BRAND_RED, padding: 0 }}
                    aria-label="Tài khoản"
                  >
                    <User size={18} />
                    {isLoggedIn && (
                      <ChevronDown
                        size={13}
                        style={{
                          transition: 'transform 0.2s',
                          transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        }}
                      />
                    )}
                  </button>

                  {isLoggedIn && dropdownOpen && (
                    <div
                      className="absolute right-0 top-full mt-3 w-52 bg-white border border-gray-200 shadow-lg z-50"
                    >
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-xs text-gray-500 uppercase tracking-widest">Xin chào</p>
                        <p className="text-sm font-semibold mt-0.5 truncate">{userName}</p>
                      </div>
                      <Link
                        to="/order"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 transition-colors"
                      >
                        <Package className="size-4 text-gray-500" />
                        Lịch Sử Đơn Hàng
                      </Link>
                      {userRole === 'ROLE_ADMIN' && (
                        <Link
                          to="/admin"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 transition-colors"
                        >
                          <LayoutDashboard className="size-4 text-gray-500" />
                          Bảng Điều Khiển
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-gray-100"
                      >
                        <LogOut className="size-4" />
                        Đăng Xuất
                      </button>
                    </div>
                  )}
                </div>

                {/* Cart */}
                <button
                  onClick={openCart}
                  className="relative"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: BRAND_RED, padding: 0 }}
                  aria-label={`Giỏ hàng (${count} sản phẩm)`}
                >
                  <ShoppingBag size={18} aria-hidden />
                  {count > 0 && (
                    <span
                      className="absolute -right-2 -top-2 flex size-4 items-center justify-center rounded-full text-[10px] font-bold text-white"
                      style={{ backgroundColor: BRAND_RED }}
                    >
                      {count}
                    </span>
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </header>
    </>
  )
}
