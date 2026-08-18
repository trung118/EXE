import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ShoppingBag, User, ChevronDown, Package, LogOut, LayoutDashboard, Menu, X } from 'lucide-react'
import { useCart } from '@/store/cart'
import logoImg from '@/assets/LOGO (1)-Photoroom.png'

type NavItem = { href?: string, label: string, children?: { href: string, label: string }[] }
const navLinks: NavItem[] = [
  { href: '/shop', label: 'Sản Phẩm' },
  // { href: '/quiz', label: 'Tìm Mùi Hương' },
  { href: '/combo', label: 'Combo' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'Về Du Hương' },
  { 
    label: 'Hướng Dẫn', 
    children: [
      { href: '/guide/order', label: 'Mua hàng' },
      { href: '/guide/delivery', label: 'Giao nhận' },
    ]
  }
]

const BRAND_RED = '#B5281C'
const HEADER_BG = '#ffffff'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [isDarkSlide, setIsDarkSlide] = useState(false)
  const lastScrollY = useRef(0)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserName] = useState('')
  const [userRole, setUserRole] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { count, openCart } = useCart()
  const location = useLocation()
  const navigate = useNavigate()
  const dropdownRef = useRef<HTMLDivElement>(null)

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register'
  const isHomePage = location.pathname === '/'
  const isBlogDetailPage = location.pathname.startsWith('/blog/')

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setScrollY(currentScrollY)
      setScrolled(currentScrollY > 20)
      
      // Handle visibility based on scroll direction
      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        setIsVisible(false) // Scrolling down
      } else {
        setIsVisible(true)  // Scrolling up
      }
      lastScrollY.current = currentScrollY
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })

    const checkAuth = () => {
      const token = localStorage.getItem('token')
      const name = localStorage.getItem('userName')
      const role = localStorage.getItem('userRole')
      if (token) {
        setIsLoggedIn(true)
        setUserName(name || 'Tài khoản')
        setUserRole(role || '')
      } else {
        setIsLoggedIn(false)
        setUserName('')
        setUserRole('')
      }
    }

    checkAuth()
    
    window.addEventListener('auth-change', checkAuth)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('auth-change', checkAuth)
    }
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

  // Listen for hero slide brightness changes
  useEffect(() => {
    const handleSlideChange = (e: Event) => {
      const detail = (e as CustomEvent).detail
      setIsDarkSlide(detail?.isDark ?? false)
    }
    window.addEventListener('hero-slide-change', handleSlideChange)
    return () => window.removeEventListener('hero-slide-change', handleSlideChange)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
    setDropdownOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileMenuOpen])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userName')
    localStorage.removeItem('userRole')
    setIsLoggedIn(false)
    setUserName('')
    setUserRole('')
    setDropdownOpen(false)
    window.dispatchEvent(new Event('auth-change'))
    navigate('/')
  }

  const isStoryPage = location.pathname.startsWith('/story')
  const hideHeaderOnStory = isStoryPage && scrollY < window.innerHeight * 1.5

  let transform = 'translateY(0)';
  if (!isAuthPage) {
    if (hideHeaderOnStory) {
      transform = 'translateY(-100%)';
    } else if (!isVisible && scrolled && !isBlogDetailPage) {
      transform = 'translateY(-100%)';
    }
  }

  let headerStyle: React.CSSProperties = {
    transform: transform,
    backgroundColor: HEADER_BG,
  }

  // Whether the header should be in "transparent hero" mode
  const isHeroMode = isHomePage && !scrolled

  if (isAuthPage) {
    headerStyle.backgroundColor = 'transparent'
  } else if (isHeroMode) {
    headerStyle.backgroundColor = 'transparent'
  }

  const navColor = (isHeroMode && isDarkSlide) ? '#FFFFFF' : BRAND_RED

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled && (isVisible || isBlogDetailPage) && !isAuthPage ? 'shadow-md' : ''}`}
        style={headerStyle}
      >
        <div className="relative mx-auto flex h-[84px] md:h-[80px] max-w-[1600px] items-center justify-between px-4 md:px-10">

          {isAuthPage ? (
            <div className="flex-1 flex justify-center items-center">
              <Link 
                to="/"
                onClick={(e) => {
                  if (location.pathname === '/') {
                    e.preventDefault()
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                }}
              >
                <img
                  src={logoImg}
                  alt="Du Hương - Scent of Lifestyle"
                  className="h-35 w-auto object-contain"
                />
              </Link>
            </div>
          ) : (
            <>
              {/* Left — Mobile menu / Desktop logo */}
              <div className="relative z-10 flex shrink-0 items-center gap-3 max-md:w-10">
                <button
                  className="md:hidden p-1 transition-colors duration-300"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: navColor }}
                  onClick={() => setMobileMenuOpen(prev => !prev)}
                  aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
                >
                  {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
                <Link
                  to="/"
                  className="hidden md:flex items-center"
                  onClick={(e) => {
                    if (location.pathname === '/') {
                      e.preventDefault()
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }
                    setMobileMenuOpen(false)
                  }}
                >
                  <img
                    src={logoImg}
                    alt="Du Hương - Scent of Lifestyle"
                    className="h-[150px] w-auto object-contain transition-all duration-300"
                    style={{
                      filter: (isHeroMode && isDarkSlide) ? 'brightness(0) invert(1)' : 'none',
                      transition: 'filter 0.5s ease, height 0.3s ease',
                    }}
                  />
                </Link>
              </div>

              {/* Center — Logo (mobile only) */}
              <Link
                to="/"
                className="pointer-events-auto absolute left-1/2 top-1/2 z-[1] md:hidden"
                style={{ transform: 'translate(-50%, -50%) scale(2.6)' }}
                onClick={(e) => {
                  if (location.pathname === '/') {
                    e.preventDefault()
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  setMobileMenuOpen(false)
                }}
              >
                <img
                  src={logoImg}
                  alt="Du Hương - Scent of Lifestyle"
                  style={{
                    display: 'block',
                    height: '34px',
                    width: 'auto',
                    objectFit: 'contain',
                    filter: (isHeroMode && isDarkSlide) ? 'brightness(0) invert(1)' : 'none',
                    transition: 'filter 0.5s ease',
                  }}
                />
              </Link>

              {/* Center — Navigation: căn giữa tuyệt đối */}
              <nav
                className="hidden md:flex items-center gap-9"
                style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}
              >
                {navLinks.map(link => {
                  if (link.children) {
                    return (
                      <div key={link.label} className="group relative">
                        <button className="flex items-center gap-1 text-[13px] font-sans uppercase tracking-[0.15em] pb-[6px] transition-colors duration-300 opacity-80 font-medium group-hover:opacity-100 group-hover:font-bold" style={{ color: navColor }}>
                          {link.label}
                          <ChevronDown size={14} className="mt-0.5" />
                        </button>
                        <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                          <div className="bg-white shadow-xl border border-gray-100 py-2 w-48 flex flex-col">
                            {link.children.map(child => (
                              <Link key={child.href} to={child.href} className="px-5 py-2.5 text-[12px] font-sans uppercase tracking-[0.1em] text-gray-700 hover:bg-gray-50 hover:text-[#B5281C] transition-colors whitespace-nowrap text-center">
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    )
                  }
                  const isActive = link.href && location.pathname.startsWith(link.href)
                  return (
                    <Link
                      key={link.href}
                      to={link.href!}
                      className="group relative text-[13px] font-sans uppercase tracking-[0.15em] pb-[6px] transition-colors duration-300"
                      style={{ color: navColor, textDecoration: 'none' }}
                    >
                      <span className={`transition-all duration-300 ${isActive ? 'opacity-100 font-bold' : 'opacity-80 font-medium group-hover:opacity-100 group-hover:font-bold'}`}>
                        {link.label}
                      </span>
                      {/* Sweep underline animation */}
                      <span
                        className={`absolute bottom-0 left-1/2 h-[2px] -translate-x-1/2 transition-all duration-300 ease-out ${isActive ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                          }`}
                        style={{ backgroundColor: navColor }}
                      />
                    </Link>
                  )
                })}
              </nav>

              {/* Right — User + Cart */}
              <div className="relative z-10 flex shrink-0 items-center justify-end gap-4 max-md:w-[72px] md:gap-5">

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
                    className="flex items-center gap-1 group transition-colors duration-300"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: navColor, padding: 0 }}
                    aria-label="Tài khoản"
                  >
                    <User size={18} className="transition-transform duration-300 group-hover:scale-110" />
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
                  className="relative group"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: navColor, padding: 0 }}
                  aria-label={`Giỏ hàng (${count} sản phẩm)`}
                >
                  <ShoppingBag size={18} aria-hidden className="transition-transform duration-300 group-hover:scale-110" />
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

      {/* Mobile navigation drawer */}
      {!isAuthPage && (
        <>
          <div
            className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 md:hidden ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <nav
            className={`fixed top-0 left-0 z-50 h-full w-[min(85vw,320px)] flex flex-col shadow-2xl transition-transform duration-300 ease-out md:hidden ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
            style={{ backgroundColor: HEADER_BG }}
          >
            <div className="flex items-center justify-between px-5 py-1 border-b border-gray-100">
              <img src={logoImg} alt="Du Hương" className="h-26 w-auto object-contain" />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1"
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: BRAND_RED }}
                aria-label="Đóng menu"
              >
                <X size={22} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-1 flex flex-col gap-1">
              {navLinks.map(link => {
                if (link.children) {
                  return (
                    <div key={link.label} className="flex flex-col border-b border-gray-50 py-2">
                      <p className="py-2 text-sm font-medium uppercase tracking-[0.12em]" style={{ color: 'rgba(26,21,16,0.75)' }}>{link.label}</p>
                      <div className="flex flex-col pl-4 gap-1">
                        {link.children.map(child => (
                          <Link key={child.href} to={child.href} onClick={() => setMobileMenuOpen(false)} className="py-2 text-[13px] font-medium uppercase tracking-[0.1em] text-gray-500 hover:text-[#B5281C]">
                            - {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )
                }
                const isActive = link.href && location.pathname.startsWith(link.href)
                return (
                  <Link
                    key={link.href}
                    to={link.href!}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 text-sm font-medium uppercase tracking-[0.12em] border-b border-gray-50 transition-colors"
                    style={{ color: isActive ? BRAND_RED : 'rgba(26,21,16,0.75)' }}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </div>
            <div className="px-5 py-5 border-t border-gray-100">
              {isLoggedIn ? (
                <div className="space-y-2">
                  <p className="text-xs text-gray-500 uppercase tracking-widest">Xin chào, {userName}</p>
                  <Link to="/order" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm">Lịch Sử Đơn Hàng</Link>
                  {userRole === 'ROLE_ADMIN' && (
                    <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm">Bảng Điều Khiển</Link>
                  )}
                  <button onClick={() => { handleLogout(); setMobileMenuOpen(false) }} className="block py-2 text-sm text-red-600">Đăng Xuất</button>
                </div>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center py-3 text-sm font-medium uppercase tracking-wider text-white rounded-full"
                  style={{ backgroundColor: BRAND_RED }}
                >
                  Đăng Nhập
                </Link>
              )}
            </div>
          </nav>
        </>
      )}
    </>
  )
}
