import { Routes, Route, Navigate, useLocation, Outlet } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AnimatePresence, motion } from 'framer-motion'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CartDrawer from '@/components/CartDrawer'

// Guard: chỉ ROLE_ADMIN mới được vào
function RequireAdmin({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('token')
  const role = localStorage.getItem('userRole')
  if (!token || role !== 'ROLE_ADMIN') {
    return <Navigate to="/" replace />
  }
  return <>{children}</>
}

function Layout() {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register'

  return (
    <>
      {!isAdmin && <Header />}
      <Outlet />
      {!isAdmin && !isAuthPage && <Footer />}
    </>
  )
}

const MessengerIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M18 0C8.05887 0 0 7.55836 0 16.9286C0 22.2599 2.68414 27.0543 6.84711 30.1378C7.07353 30.3065 7.21376 30.5694 7.20239 30.8494L6.94056 34.7578C6.90226 35.3283 7.52554 35.6888 8.01633 35.3789L11.7824 33.0031C12.0016 32.8647 12.2618 32.8361 12.4977 32.9038C14.237 33.4026 16.0824 33.6766 18 33.6766C27.9411 33.6766 36 26.1182 36 16.748C36 7.37775 27.9411 0 18 0Z" fill="url(#paint0_linear)"/>
    <path d="M19.8055 23.3644L15.2268 18.4632C14.7937 18.0006 14.0664 17.9622 13.5857 18.3756L8.64758 22.6214C8.07727 23.1118 7.24838 22.4283 7.59258 21.7584L12.7144 11.9079C13.0645 11.2338 13.9929 11.0851 14.5422 11.6111L19.1209 16.5123C19.554 16.9749 20.2813 17.0133 20.762 16.5999L25.7001 12.3541C26.2704 11.8637 27.0993 12.5472 26.7551 13.2171L21.6333 23.0676C21.2832 23.7417 20.3548 23.8904 19.8055 23.3644Z" fill="white"/>
    <defs>
      <linearGradient id="paint0_linear" x1="18" y1="0" x2="18" y2="36" gradientUnits="userSpaceOnUse">
        <stop stopColor="#D9382B"/>
        <stop offset="1" stopColor="#B5281C"/>
      </linearGradient>
    </defs>
  </svg>
)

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
import OrderDetailsPage from '@/routes/order.details'
import Combo from './routes/combo'
import PolicyShipping from '@/routes/policy.shipping'
import PolicyReturn from '@/routes/policy.return'
import PolicyTerms from '@/routes/policy.terms'
import GuideDelivery from '@/routes/guide.delivery'
import GuideOrder from '@/routes/guide.order'
import StorySuongTra from './routes/story.suong-tra' 
import StorySuongMoc from '@/routes/story.suong-moc'

export default function App() {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register'

  return (
    <div className="flex min-h-screen flex-col font-sans antialiased bg-[#FFF8F0]">
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="flex min-h-screen flex-col w-full"
        >
          <Routes location={location}>
            <Route element={<Layout />}>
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
              <Route path="/order/details/:id" element={<OrderDetailsPage />} />
              <Route path="/combo" element={<Combo />} />
              <Route path="/policy/shipping" element={<PolicyShipping />} />
              <Route path="/policy/return" element={<PolicyReturn />} />
              <Route path="/policy/terms" element={<PolicyTerms />} />
              <Route path="/guide/delivery" element={<GuideDelivery />} />
              <Route path="/guide/order" element={<GuideOrder />} />
              <Route path="/story/suong-tra" element={<StorySuongTra />} />
              <Route path="/story/suong-moc" element={<StorySuongMoc />} />
              <Route path="*" element={
                <main className="flex-1 flex items-center justify-center py-24"><h1 className="font-display text-3xl font-medium">404 - Không tìm thấy trang</h1></main>
              } />
            </Route>
          </Routes>
        </motion.div>
      </AnimatePresence>
      {!isAdmin && <CartDrawer />}
      
      {/* Messenger Floating Icon */}
      {!isAdmin && !isAuthPage && (
        <a
          href="https://m.me/61590347860511"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-24 right-6 z-50 flex items-center justify-center hover:scale-110 transition-transform duration-300 drop-shadow-lg"
          aria-label="Chat trên Messenger"
        >
          <MessengerIcon className="w-[68px] h-[68px]" />
        </a>
      )}

      <Toaster position="top-right" richColors closeButton />
    </div>
  )
}

