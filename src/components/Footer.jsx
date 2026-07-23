import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-navy rounded-t-[2.5rem] px-8 md:px-16 py-16 mt-8">
      <div className="grid md:grid-cols-4 gap-10">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center">
            <span className="text-navy font-bold text-sm">IV</span>
          </div>
          <span className="text-xl font-bold text-white">Imperial Vault</span>
        </div>

        {/* Resources */}
        <div>
          <p className="text-white font-semibold mb-4">Resources</p>
          <ul className="space-y-3 text-white/50 text-sm">
            <li><a href="#" className="hover:text-gold transition-colors">Markets & Funds</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Learn</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Help & Support</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Blog</a></li>
          </ul>
        </div>

       {/* Company */}
        <div>
          <p className="text-white font-semibold mb-4">Company</p>
          <ul className="space-y-3 text-white/50 text-sm">
            <li><a href="#" className="hover:text-gold transition-colors">About</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Careers</a></li>
            <li><Link to="/coming-soon" className="hover:text-gold transition-colors">Coming Soon</Link></li>
            <li><a href="#" className="hover:text-gold transition-colors">Privacy</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Terms</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <p className="text-white font-semibold mb-4">Subscribe to News</p>
          <form className="flex items-center bg-white/10 rounded-full pl-4 pr-1 py-1">
            <input
              type="email"
              placeholder="Your e-mail"
              className="bg-transparent text-white placeholder-white/40 text-sm flex-1 outline-none"
            />
            <button
              type="submit"
              className="w-9 h-9 rounded-full bg-gold text-navy flex items-center justify-center hover:bg-gold-light transition-colors"
            >
              →
            </button>
          </form>

          <div className="flex items-center gap-4 mt-6">
            <a href="#" className="text-white/50 hover:text-gold transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
            </a>
            <a href="#" className="text-white/50 hover:text-gold transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="#" className="text-white/50 hover:text-gold transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
          </div>
        </div>
      </div>

      <p className="text-white/30 text-xs mt-12">
        © 2026 Imperial Vault Bank. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer