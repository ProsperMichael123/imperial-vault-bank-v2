import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

function generateCaptchaText(length = 6) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789" // no confusing 0/O/1/I
  let result = ""
  for (let i = 0; i < length; i++) {
    result += chars[Math.floor(Math.random() * chars.length)]
  }
  return result
}

function Captcha() {
  const navigate = useNavigate()
  const [captchaText, setCaptchaText] = useState("")
  const [input, setInput] = useState("")
  const [error, setError] = useState("")
  const [verified, setVerified] = useState(false)

  useEffect(() => {
    setCaptchaText(generateCaptchaText())
  }, [])

  const refreshCaptcha = () => {
    setCaptchaText(generateCaptchaText())
    setInput("")
    setError("")
  }

  const handleVerify = (e) => {
    e.preventDefault()
    if (input.trim().toUpperCase() === captchaText) {
      setVerified(true)
      setError("")
      setTimeout(() => navigate('/dashboard'), 1200)
    } else {
      setError("That doesn't match. Try again.")
      refreshCaptcha()
    }
  }

  // Generate consistent-per-render random values for each letter's distortion
  const letters = captchaText.split("").map((char, i) => ({
    char,
    rotate: (Math.sin(i * 12.9898) * 10000 % 1) * 30 - 15, // pseudo-random -15 to 15deg
    yOffset: (Math.sin(i * 78.233) * 10000 % 1) * 14 - 7,   // pseudo-random -7 to 7px
  }))

  return (
    <div className="min-h-screen bg-offwhite flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center">
            <span className="text-navy font-bold text-sm">IV</span>
          </div>
          <span className="text-xl font-bold text-navy">Imperial Vault</span>
        </Link>

        <div className="bg-white border border-navy/10 rounded-3xl p-8 md:p-10 shadow-sm text-center">
          <h1 className="text-2xl font-bold text-navy">Verify You're Human</h1>
          <p className="text-slate-500 text-sm mt-2">
            Enter the characters shown below to continue
          </p>

          {/* Distorted captcha display */}
          <div className="mt-8 relative bg-navy rounded-2xl h-28 flex items-center justify-center overflow-hidden select-none">
            {/* Noise lines */}
            <svg className="absolute inset-0 w-full h-full opacity-30" preserveAspectRatio="none">
              <line x1="0" y1="20%" x2="100%" y2="80%" stroke="#C9A227" strokeWidth="1" />
              <line x1="0" y1="70%" x2="100%" y2="15%" stroke="#C9A227" strokeWidth="1" />
              <line x1="10%" y1="0" x2="90%" y2="100%" stroke="#F8F8F6" strokeWidth="1" />
            </svg>

            {/* Distorted letters */}
            <div className="flex items-center gap-1 relative z-10">
              {letters.map((l, i) => (
                <span
                  key={i}
                  className="text-3xl font-bold text-gold"
                  style={{
                    display: "inline-block",
                    transform: `rotate(${l.rotate}deg) translateY(${l.yOffset}px)`,
                    fontFamily: "monospace",
                    letterSpacing: "2px",
                  }}
                >
                  {l.char}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={refreshCaptcha}
            className="mt-3 text-sm text-navy/60 hover:text-gold transition-colors inline-flex items-center gap-1"
          >
            ↻ Get a new code
          </button>

          <form onSubmit={handleVerify} className="mt-6 space-y-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter the code above"
              autoComplete="off"
              className="w-full px-4 py-3 rounded-xl border border-navy/15 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all text-center tracking-widest font-medium uppercase"
            />

            {error && <p className="text-red-500 text-sm">{error}</p>}
            {verified && <p className="text-emerald-600 text-sm font-medium">✓ Verified! Redirecting...</p>}

            <button
              type="submit"
              disabled={verified}
              className="w-full px-5 py-3.5 rounded-full bg-navy text-white font-semibold hover:bg-navy-light transition-colors disabled:opacity-50"
            >
              Verify
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Captcha