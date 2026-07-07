import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const tabs = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Investment", path: "/dashboard/investment" },
  { label: "Portfolio", path: "/dashboard/portfolio" },
  { label: "Activity", path: "/dashboard/activity" },
  { label: "Profile", path: "/dashboard/profile" },
]

function DashboardNavbar() {
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)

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
          <button className="relative hidden sm:flex w-10 h-10 rounded-full bg-navy items-center justify-center text-white/70 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-orange-500 rounded-full"></span>
          </button>
          <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center text-navy font-bold text-sm">
            JD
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