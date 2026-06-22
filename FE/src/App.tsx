import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { Toaster } from 'sonner'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CartDrawer from '@/components/CartDrawer'
import ScrollToTop from '@/components/ScrollToTop'

// Guard: chỉ ROLE_ADMIN mới được vào
function RequireAdmin({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('token')
  const role = localStorage.getItem('userRole')
  if (!token || role !== 'ROLE_ADMIN') {
    return <Navigate to="/" replace />
  }
  return <>{children}</>
}

// Pages
import HomePage from '@/routes/index'
import ShopPage from '@/routes/shop.index'
import ProductDetailPage from '@/routes/shop.$product'
import GiftsPage from '@/routes/gifts'
import QuizPage from '@/routes/quiz'
import BlogIndexPage from '@/routes/blog.index'
import BlogDetailPage from '@/routes/blog.$slug'
import AboutPage from '@/routes/about'
import LoginPage from '@/routes/login'
import RegisterPage from '@/routes/register'
import AdminPage from '@/routes/admin'
import CheckoutPage from '@/routes/checkout'
import CheckoutSuccessPage from '@/routes/checkout.success'
import ProfilePage from '@/routes/profile'
import Combo from './routes/combo'

export default function App() {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register'

  return (
    <div className="flex min-h-screen flex-col font-sans antialiased">
      <ScrollToTop />
      {!isAdmin && <Header />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/shop/:product" element={<ProductDetailPage />} />
        <Route path="/gifts" element={<GiftsPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/blog" element={<BlogIndexPage />} />
        <Route path="/blog/:slug" element={<BlogDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/admin" element={<RequireAdmin><AdminPage /></RequireAdmin>} />
        {/* Checkout & Profile */}
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
        <Route path="/order" element={<ProfilePage />} />
        <Route path="/combo" element={<Combo />} />
        <Route path="*" element={
          <main className="flex-1 flex items-center justify-center py-24"><h1 className="font-display text-3xl font-medium">404 - Không tìm thấy trang</h1></main>
        } />
      </Routes>
      {!isAdmin && !isAuthPage && <Footer />}
      {!isAdmin && <CartDrawer />}
      <Toaster position="top-right" richColors closeButton />
    </div>
  )
}
