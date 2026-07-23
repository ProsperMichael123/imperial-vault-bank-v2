import { Link, useNavigate, Navigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

function Login() {
  const navigate = useNavigate()
  const { login, currentUser, isAdmin } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  if (currentUser) {
    console.log("[Login] Already authenticated. isAdmin:", isAdmin)
    return <Navigate to={isAdmin ? "/admin" : "/dashboard"} replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setSubmitting(true)

    try {
      console.log("[Login] Attempting login for", email)
      await login(email, password)
      console.log("[Login] Login succeeded, waiting for admin status to resolve...")
      // Navigation is handled by the currentUser check above once AuthContext
      // finishes loading the user's isAdmin flag. We don't navigate manually
      // here to avoid a race where isAdmin hasn't loaded yet.
    } catch (err) {
      console.error("[Login] Login failed:", err.code, err.message)
      setError("Invalid email or password.")
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-offwhite flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center">
            <span className="text-navy font-bold text-sm">IV</span>
          </div>
          <span className="text-xl font-bold text-navy">Imperial Vault</span>
        </Link>

        <div className="bg-white border border-navy/10 rounded-3xl p-8 md:p-10 shadow-sm">
          <h1 className="text-2xl md:text-3xl font-bold text-navy text-center">
            Welcome Back
          </h1>
          <p className="text-slate-500 text-center mt-2 text-sm">
            Log in to access your portfolio
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">
                Email Address
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl border border-navy/15 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 rounded-xl border border-navy/15 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy transition-colors text-sm"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
                {error}
              </p>
            )}

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-500">
                <input type="checkbox" className="rounded border-navy/20 text-gold focus:ring-gold/30" />
                Remember me
              </label>
              <a href="#" className="text-navy font-medium hover:text-gold transition-colors">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="block w-full text-center px-5 py-3.5 rounded-full bg-navy text-white font-semibold hover:bg-navy-light transition-colors disabled:opacity-50"
            >
              {submitting ? "Logging In..." : "Log In"}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-slate-500 mt-6">
          Don't have an account?{" "}
          <Link to="/signup" className="text-navy font-semibold hover:text-gold transition-colors">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login