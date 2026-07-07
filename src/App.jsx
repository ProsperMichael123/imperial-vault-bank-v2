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
          <Route path="/dashboard/deposit" element={<Deposit />} />
          <Route path="/dashboard/investment" element={<Investment />} />
          <Route path="/dashboard/portfolio" element={<Portfolio />} />
          <Route path="/dashboard/profile" element={<Profile />} />
          <Route path="/dashboard/activity" element={<Activity />} />
          <Route path="/dashboard/withdraw" element={<Withdraw />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </motion.div>
    </>
  )
}

export default App