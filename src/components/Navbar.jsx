import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

function Navbar() {
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Markets", href: "#markets" },
    { label: "Insights", href: "#insights" },
  ]

  return (
    <nav className="relative px-6 md:px-8 py-5 bg-offwhite">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center">
            <span className="text-navy font-bold text-sm">IV</span>
          </div>
          <span className="text-lg md:text-xl font-bold text-navy">Imperial Vault</span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8 text-charcoal font-medium">
          {navLinks.map((link) =>
            link.href.startsWith("/") ? (
              <Link
                key={link.label}
                to={link.href}
                className={`transition-colors ${
                  location.pathname === link.href ? "text-gold" : "hover:text-gold"
                }`}
              >
                {link.label}
              </Link>
            ) : (
              <a key={link.label} href={link.href} className="hover:text-gold transition-colors">
                {link.label}
              </a>
            )
          )}
        </div>

        {/* Desktop buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link to="/login" className="px-5 py-2 rounded-full text-navy font-medium hover:bg-navy/5 transition-colors">
            Log In
          </Link>
          <Link to="/signup" className="px-5 py-2 rounded-full bg-navy text-white font-medium hover:bg-navy-light transition-colors">
            Get Started
          </Link>
        </div>

        {/* Mobile hamburger button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-full hover:bg-navy/5 transition-colors"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6 text-navy" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu panel */}
      {isOpen && (
        <div className="md:hidden mt-5 pb-4 flex flex-col gap-4 border-t border-navy/10 pt-5">
          {navLinks.map((link) =>
            link.href.startsWith("/") ? (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={`font-medium transition-colors ${
                  location.pathname === link.href ? "text-gold" : "text-charcoal hover:text-gold"
                }`}
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-charcoal font-medium hover:text-gold transition-colors"
              >
                {link.label}
              </a>
            )
          )}
          <div className="flex flex-col gap-3 mt-2">
            <Link to="/login" className="w-full text-center px-5 py-2.5 rounded-full text-navy font-medium border border-navy/20 hover:bg-navy/5 transition-colors">
              Log In
            </Link>
            <Link to="/signup" className="w-full text-center px-5 py-2.5 rounded-full bg-navy text-white font-medium hover:bg-navy-light transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar