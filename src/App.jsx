import { Routes, Route, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Captcha from './pages/Captcha'
import Dashboard from './pages/Dashboard'
import PageLoader from './components/PageLoader'
import Deposit from './pages/Deposit'
import Investment from './pages/Investment'
import Portfolio from './pages/Portfolio'
import Profile from './pages/Profile'
import Activity from './pages/Activity'
import Withdraw from './pages/Withdraw'
import Services from './pages/Services'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'
import AdminDashboard from './pages/AdminDashboard'
import Markets from './pages/Markets'
import Insights from './pages/Insights'
import ComingSoon from './pages/ComingSoon'
import DashboardGuide from './pages/DashboardGuide'

function App() {
  const location = useLocation()
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => setIsLoading(false), 600)
    return () => clearTimeout(timer)
  }, [location.pathname])

  return (
    <>
      <AnimatePresence>
        {isLoading && <PageLoader key="loader" />}
      </AnimatePresence>

      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <Routes location={location}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/captcha" element={<Captcha />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/dashboard/investment" element={<ProtectedRoute><Investment /></ProtectedRoute>} />
          <Route path="/dashboard/portfolio" element={<ProtectedRoute><Portfolio /></ProtectedRoute>} />
          <Route path="/dashboard/deposit" element={<ProtectedRoute><Deposit /></ProtectedRoute>} />
          <Route path="/dashboard/withdraw" element={<ProtectedRoute><Withdraw /></ProtectedRoute>} />
          <Route path="/dashboard/activity" element={<ProtectedRoute><Activity /></ProtectedRoute>} />
          <Route path="/dashboard/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/services" element={<Services />} />
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/markets" element={<Markets />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/coming-soon" element={<ComingSoon />} />
          <Route path="/dashboard/guide" element={<ProtectedRoute><DashboardGuide /></ProtectedRoute>} />
        </Routes>
      </motion.div>
    </>
  )
}

export default App