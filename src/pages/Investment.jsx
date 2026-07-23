import { useState } from 'react'
import DashboardNavbar from '../components/dashboard/DashboardNavbar'
import { usePortfolio } from '../context/PortfolioContext'

const options = [
  {
    id: "real-estate", name: "Real Estate", icon: "🏢", color: "bg-amber-500",
    desc: "Fractional ownership in commercial and residential properties across major markets.",
    returnRate: 0.10, returns: "20 - 28% / yr", risk: "Moderate", riskScore: 45, minInvest: 500,
  },
  {
    id: "stocks", name: "Stocks & Equities", icon: "📈", color: "bg-emerald-500",
    desc: "Direct access to global equity markets, from blue-chip to growth stocks.",
    returnRate: 0.105, returns: "15 - 35% / yr", risk: "Moderate - High", riskScore: 65, minInvest: 50,
  },
  {
    id: "bonds", name: "Bonds & Fixed Income", icon: "📜", color: "bg-sky-500",
    desc: "Government and corporate bonds offering predictable, stable returns.",
    returnRate: 0.045, returns: "7 - 13% / yr", risk: "Low", riskScore: 20, minInvest: 1000,
  },
  {
    id: "etfs", name: "ETFs & Index Funds", icon: "📊", color: "bg-indigo-500",
    desc: "Diversified baskets of assets tracking major indices with lower volatility.",
    returnRate: 0.075, returns: "12 - 23% / yr", risk: "Low - Moderate", riskScore: 35, minInvest: 100,
  },
  {
    id: "crypto", name: "Digital Assets", icon: "◈", color: "bg-orange-500",
    desc: "Curated exposure to major cryptocurrencies through managed portfolios.",
    returnRate: 0.15, returns: "Variable (typically 30 - 50%+ / yr)", risk: "High", riskScore: 90, minInvest: 50,
  },
  {
    id: "mutual-funds", name: "Mutual Funds", icon: "🗂", color: "bg-rose-500",
    desc: "Professionally managed pooled funds spanning multiple asset classes.",
    returnRate: 0.07, returns: "12 - 21% / yr", risk: "Moderate", riskScore: 50, minInvest: 250,
  },
]

function Investment() {
  const { accountBalance, invest } = usePortfolio()
  const [selected, setSelected] = useState(null)
  const [amount, setAmount] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const openModal = (opt) => {
    setSelected(opt)
    setAmount("")
    setError("")
    setSuccess(false)
  }

  const [investing, setInvesting] = useState(false)

  const handleInvest = async () => {
    if (investing) {
      console.warn("[Investment] Invest already in progress, ignoring duplicate click")
      return
    }

    const num = parseFloat(amount)
    if (isNaN(num) || num <= 0) {
      setError("Enter a valid amount.")
      return
    }
    if (num < selected.minInvest) {
      setError(`Minimum investment is $${selected.minInvest.toLocaleString()}.`)
      return
    }
    if (num > accountBalance) {
      setError("Insufficient account balance.")
      return
    }

    setInvesting(true)
    const ok = await invest(selected, num)
    setInvesting(false)

    if (ok) {
      setSuccess(true)
      setError("")
      setTimeout(() => setSelected(null), 1500)
    } else {
      setError("Investment failed. Please try again.")
    }
  }

  return (
    <div className="min-h-screen bg-navy p-4 md:p-6 space-y-4">
      <DashboardNavbar />

      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">Investment Options</h1>
            <p className="text-white/50 text-sm">Choose an asset class to start building your portfolio</p>
          </div>
          <div className="bg-navy-light rounded-xl px-5 py-3">
            <p className="text-white/40 text-xs">Available Balance</p>
            <p className="text-gold font-bold text-lg">${accountBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {options.map((opt) => (
            <button
              key={opt.id}
              onClick={() => openModal(opt)}
              className="bg-navy-light rounded-2xl p-6 text-left hover:-translate-y-1 hover:shadow-xl transition-all duration-300 border border-white/5 hover:border-gold/30"
            >
              <div className={`w-12 h-12 rounded-2xl ${opt.color} flex items-center justify-center text-xl`}>
                {opt.icon}
              </div>
              <h3 className="text-white font-semibold text-lg mt-4">{opt.name}</h3>
              <p className="text-white/50 text-sm mt-2 leading-relaxed">{opt.desc}</p>

              <div className="flex items-center justify-between mt-5 pt-5 border-t border-white/10">
                <div>
                  <p className="text-white/40 text-xs">Est. Return</p>
                  <p className="text-emerald-400 text-sm font-semibold">{opt.returns}</p>
                </div>
                <div>
                  <p className="text-white/40 text-xs">Risk</p>
                  <p className="text-white text-sm font-medium">{opt.risk}</p>
                </div>
                <div>
                  <p className="text-white/40 text-xs">Min.</p>
                  <p className="text-gold text-sm font-semibold">${opt.minInvest.toLocaleString()}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Invest modal */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-navy-light rounded-3xl p-8 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`w-14 h-14 rounded-2xl ${selected.color} flex items-center justify-center text-2xl`}>
              {selected.icon}
            </div>
            <h2 className="text-2xl font-bold text-white mt-4">{selected.name}</h2>
            <p className="text-white/60 text-sm mt-2">{selected.desc}</p>

            <div className="grid grid-cols-3 gap-3 mt-6">
              <div className="bg-navy rounded-xl p-3 text-center">
                <p className="text-white/40 text-xs">Return</p>
                <p className="text-emerald-400 text-sm font-semibold mt-1">{selected.returns}</p>
              </div>
              <div className="bg-navy rounded-xl p-3 text-center">
                <p className="text-white/40 text-xs">Risk</p>
                <p className="text-white text-sm font-semibold mt-1">{selected.risk}</p>
              </div>
              <div className="bg-navy rounded-xl p-3 text-center">
                <p className="text-white/40 text-xs">Minimum</p>
                <p className="text-gold text-sm font-semibold mt-1">${selected.minInvest.toLocaleString()}</p>
              </div>
            </div>

            {!success ? (
              <>
                <div className="mt-6">
                  <label className="block text-sm font-medium text-white/60 mb-1.5">Amount to Invest</label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder={`Min. $${selected.minInvest}`}
                    className="w-full px-4 py-3 rounded-xl bg-navy border border-white/10 text-white outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
                  />
                  <p className="text-white/40 text-xs mt-1.5">
                    Available balance: ${accountBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </p>
                  {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
                </div>

                <div className="flex items-center gap-3 mt-6">
                  <button
                    onClick={() => setSelected(null)}
                    className="flex-1 px-5 py-3 rounded-full border border-white/20 text-white font-medium hover:bg-white/5 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleInvest}
                    disabled={investing}
                    className="flex-1 px-5 py-3 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-colors disabled:opacity-50"
                  >
                    {investing ? "Processing..." : "Invest Now"}
                  </button>
                </div>
              </>
            ) : (
              <div className="mt-6 bg-emerald-400/10 border border-emerald-400/30 rounded-xl p-4 text-center">
                <p className="text-emerald-400 font-semibold">✓ Investment successful!</p>
                <p className="text-white/50 text-sm mt-1">Check your Portfolio to see it grow.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Investment