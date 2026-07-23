import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { usePortfolio } from '../../context/PortfolioContext'

const tabs = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Investment", path: "/dashboard/investment" },
  { label: "Portfolio", path: "/dashboard/portfolio" },
  { label: "Activity", path: "/dashboard/activity" },
  { label: "Guide", path: "/dashboard/guide" },
  { label: "Profile", path: "/dashboard/profile" },
]

function DashboardNavbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { logout, currentUser } = useAuth()
  const { transactions } = usePortfolio()
  const [isOpen, setIsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)

  // Build notifications from transaction activity: newest first, capped to 10
  const notifications = [...transactions]
    .sort((a, b) => b.id - a.id)
    .slice(0, 10)
    .map((t) => ({
      id: t.id,
      message:
        t.status === "Pending"
          ? `${t.type} of $${t.amount?.toLocaleString()} submitted, awaiting review`
          : t.status === "Successful"
          ? `${t.type} of $${t.amount?.toLocaleString()} was approved`
          : `${t.type} of $${t.amount?.toLocaleString()} was rejected`,
      status: t.status,
      date: t.date,
    }))

  const unreadCount = notifications.filter((n) => n.status !== "Pending").length

  const handleLogout = async () => {
    console.log("[DashboardNavbar] Log Out button clicked")
    try {
      await logout()
      console.log("[DashboardNavbar] logout() resolved, navigating to /login")
      navigate('/login')
    } catch (err) {
      console.error("[DashboardNavbar] logout() failed:", err)
    }
  }

  return (
    <nav className="relative bg-navy-light rounded-2xl">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center">
              <span className="text-navy font-bold text-sm">IV</span>
            </div>
            <span className="text-lg font-bold text-white hidden sm:block">Imperial Vault</span>
          </Link>

          <div className="hidden lg:flex items-center gap-1 bg-navy rounded-full p-1">
            {tabs.map((tab) => (
              <Link
                key={tab.label}
                to={tab.path}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  location.pathname === tab.path
                    ? "bg-white text-navy"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden sm:flex w-10 h-10 rounded-full bg-navy items-center justify-center text-white/70 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" strokeLinecap="round" strokeLinejoin="round" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35" />
            </svg>
          </button>
          <div className="relative hidden sm:block">
            <button
              onClick={() => setNotifOpen((n) => !n)}
              className="relative w-10 h-10 rounded-full bg-navy flex items-center justify-center text-white/70 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              {notifications.length > 0 && (
                <span className="absolute top-2 right-2.5 w-2 h-2 bg-orange-500 rounded-full"></span>
              )}
            </button>

            {notifOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
                <div className="absolute right-0 top-12 bg-navy-light rounded-xl shadow-lg w-80 max-h-96 overflow-y-auto z-50">
                  <p className="px-4 py-3 text-white font-medium text-sm border-b border-white/10">
                    Notifications
                  </p>
                  {notifications.length === 0 ? (
                    <p className="px-4 py-6 text-white/40 text-sm text-center">No notifications yet.</p>
                  ) : (
                    notifications.map((n) => (
                      <div key={n.id} className="px-4 py-3 border-b border-white/5 last:border-0">
                        <div className="flex items-start gap-2">
                          <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                            n.status === "Pending" ? "bg-gold" : n.status === "Successful" ? "bg-emerald-400" : "bg-red-400"
                          }`}></span>
                          <div>
                            <p className="text-white/80 text-sm">{n.message}</p>
                            <p className="text-white/30 text-xs mt-0.5">{n.date}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}
          </div>
         <div className="relative">
            <button
              onClick={() => setProfileOpen((p) => !p)}
              className="w-10 h-10 rounded-full bg-gold flex items-center justify-center text-navy font-bold text-sm"
            >
              {currentUser?.email?.[0]?.toUpperCase() || "U"}
            </button>

            {profileOpen && (
              <>
                {/* Invisible overlay to catch outside clicks and close the menu */}
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setProfileOpen(false)}
                />
                <div className="absolute right-0 top-12 bg-navy-light rounded-xl shadow-lg py-2 w-48 z-50">
                  <p className="px-4 py-2 text-white/50 text-xs truncate border-b border-white/10">
                    {currentUser?.email}
                  </p>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2.5 text-white/70 hover:text-white hover:bg-white/5 text-sm transition-colors"
                  >
                    Log Out
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-navy text-white/70 hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {isOpen && (
        <div className="lg:hidden px-6 pb-5 pt-2 flex flex-col gap-2 border-t border-white/10">
          {tabs.map((tab) => (
            <Link
              key={tab.label}
              to={tab.path}
              onClick={() => setIsOpen(false)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                location.pathname === tab.path
                  ? "bg-gold text-navy"
                  : "bg-navy text-white/70 hover:text-white"
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}

export default DashboardNavbar