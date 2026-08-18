import { Link, useLocation } from 'react-router-dom'
import logoImg from '@/assets/LOGO (1).jpg'

const FOOTER_BG = '#C0392B'
const FOOTER_TEXT = 'rgba(255,255,255,0.85)'
const FOOTER_HEADING = '#ffffff'

const navLinks = [
  { href: '/shop', label: 'Sản Phẩm' },
  { href: '/combo', label: 'Combo Quà' },
  // { href: '/quiz', label: 'Tìm Mùi Hương' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: "Câu Chuyện Du Hương" },
]

// Icons
const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden>
    <path d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
  </svg>
)

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
)

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
)

// Map/Phone/Email icons
const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" className="size-4 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
)
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.07 9.71a19.78 19.78 0 0 1-3.07-8.67A2 2 0 0 1 3 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
)
const MailIcon = () => (
  <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
)

export default function Footer() {
  const location = useLocation()
  const isStoryPage = location.pathname.startsWith('/story/')

  return (
    <footer className={isStoryPage ? "" : "mt-24"} style={{ backgroundColor: FOOTER_BG }}>

      {/* Main grid */}
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Col 1 — Thông tin liên hệ */}
        {/* <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-5" style={{ color: FOOTER_HEADING }}>
            Thông tin liên hệ
          </h4>
          <ul className="space-y-3 text-[13px]" style={{ color: FOOTER_TEXT }}>
            <li className="flex items-start gap-2">
              <MapPinIcon />
              <span>123 Đường Lê Lợi, Quận 1, TP. Hồ Chí Minh</span>
            </li>
            <li className="flex items-center gap-2">
              <PhoneIcon />
              <a href="tel:0901234567" className="hover:text-white transition-colors">0901 234 567</a>
            </li>
            <li className="flex items-center gap-2">
              <MailIcon />
              <a href="mailto:hello@duhuong.vn" className="hover:text-white transition-colors">hello@duhuong.vn</a>
            </li>
          </ul>
        </div> */}

        {/* Col 2 — Chính sách */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-5" style={{ color: FOOTER_HEADING }}>
            Chính sách
          </h4>
          <ul className="space-y-3 text-[13px]" style={{ color: FOOTER_TEXT }}>
            <li>
              <Link to="/policy/shipping" className="hover:text-white transition-colors flex items-center gap-1">
                <span className="text-white/50">•</span> Chính sách bảo mật
              </Link>
            </li>
            <li>
              <Link to="/policy/return" className="hover:text-white transition-colors flex items-center gap-1">
                <span className="text-white/50">•</span> Chính sách đổi trả
              </Link>
            </li>
            <li>
              <Link to="/policy/terms" className="hover:text-white transition-colors flex items-center gap-1">
                <span className="text-white/50">•</span> Điều khoản sử dụng
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3 — Câu chuyện sản phẩm */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-5" style={{ color: FOOTER_HEADING }}>
            Câu chuyện sản phẩm
          </h4>
          <ul className="space-y-3 text-[13px]" style={{ color: FOOTER_TEXT }}>
            <li>
              <Link to="/story/suong-tra" className="hover:text-white transition-colors flex items-center gap-1">
                <span className="text-white/50">•</span> Sương Trà
              </Link>
            </li>
            <li>
              <Link to="/story/suong-moc" className="hover:text-white transition-colors flex items-center gap-1">
                <span className="text-white/50">•</span> Sương Mộc
              </Link>
            </li>
          </ul>
        </div>

       <div className="md:min-w-[200px]">
  <h4 className="text-sm font-bold uppercase tracking-widest mb-5" style={{ color: FOOTER_HEADING }}>
    Khám Phá
  </h4>
  <ul className="space-y-3 text-sm" style={{ color: FOOTER_TEXT }}>
    {navLinks.map(link => (
      <li key={link.href}>
        <Link
          to={link.href}
          style={{ color: FOOTER_TEXT, textDecoration: 'none' }}
          onMouseEnter={e => (e.currentTarget.style.color = '#ffffff')}
          onMouseLeave={e => (e.currentTarget.style.color = FOOTER_TEXT)}
        >
          {link.label}
        </Link>
      </li>
    ))}
  </ul>
</div>
      </div>

      {/* Divider */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.15)' }}>
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

          {/* Social */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: FOOTER_HEADING }}>
              Mạng xã hội
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="Instagram" className="hover:opacity-70 transition-opacity" style={{ color: '#fff' }}>
                <InstagramIcon />
              </a>
              <a href="#" aria-label="TikTok" className="hover:opacity-70 transition-opacity" style={{ color: '#fff' }}>
                <TikTokIcon />
              </a>
              <a href="https://www.facebook.com/profile.php?id=61590347860511"  target="_blank"  aria-label="Facebook" className="hover:opacity-70 transition-opacity" style={{ color: '#fff' }}>
                <FacebookIcon />
              </a>
            </div>
          </div>

          {/* Copyright */}
          <p className="text-[12px] text-center" style={{ color: FOOTER_TEXT }}>
            © 2026 Du Hương - duhuong.store — Thủ công từ Việt Nam.
          </p>

          {/* Payment methods */}
          {/* <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-right" style={{ color: FOOTER_HEADING }}>
              Hình thức thanh toán
            </p>
            <div className="flex gap-2 justify-end">
              {['VISA', 'MC', 'MOMO', 'COD'].map(pm => (
                <span
                  key={pm}
                  className="px-2 py-1 rounded text-[10px] font-bold"
                  style={{ backgroundColor: 'rgba(255,255,255,0.15)', color: '#fff' }}
                >
                  {pm}
                </span>
              ))}
            </div>
          </div> */}
        </div>
      </div>
    </footer>
  )
}
