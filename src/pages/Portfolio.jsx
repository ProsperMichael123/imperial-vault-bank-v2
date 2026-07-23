import { useState } from 'react'
import { LineChart, Line, ResponsiveContainer } from 'recharts'
import DashboardNavbar from '../components/dashboard/DashboardNavbar'
import { usePortfolio } from '../context/PortfolioContext'

function Portfolio() {
  const { accountBalance, holdings, withdraw } = usePortfolio()
  const [withdrawingId, setWithdrawingId] = useState(null)

  const totalInvested = holdings.reduce((sum, h) => sum + h.invested, 0)
  const totalCurrent = holdings.reduce((sum, h) => sum + h.current, 0)
  const totalGain = totalCurrent - totalInvested
  const totalGainPct = totalInvested > 0 ? ((totalGain / totalInvested) * 100).toFixed(1) : "0.0"
  const netWorth = accountBalance + totalCurrent

  return (
    <div className="min-h-screen bg-navy p-4 md:p-6 space-y-4">
      <DashboardNavbar />

      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">Your Portfolio</h1>
        <p className="text-white/50 text-sm mb-8">Track how each of your investments is performing</p>

        <div className="bg-navy-light rounded-2xl p-6 md:p-8 mb-6">
          <div className="grid sm:grid-cols-2 gap-6 pb-6 border-b border-white/10">
            <div className="bg-navy rounded-2xl p-5">
              <p className="text-white/50 text-sm">Account Balance</p>
              <p className="text-2xl font-bold text-white mt-1">
                ${accountBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <p className="text-white/40 text-xs mt-1">Available to invest or withdraw</p>
            </div>
            <div className="bg-gold/10 border border-gold/20 rounded-2xl p-5">
              <p className="text-white/50 text-sm">Total Net Worth</p>
              <p className="text-2xl font-bold text-gold mt-1">
                ${netWorth.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <p className="text-white/40 text-xs mt-1">Balance + investments combined</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 pt-6">
            <div>
              <p className="text-white/50 text-sm">Amount Invested</p>
              <p className="text-2xl font-bold text-white mt-1">${totalInvested.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            </div>
            <div>
              <p className="text-white/50 text-sm">Current Value</p>
              <p className="text-2xl font-bold text-white mt-1">${totalCurrent.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            </div>
            <div>
              <p className="text-white/50 text-sm">Total Gain</p>
              <div className="flex items-center gap-2 mt-1">
                <p className={`text-2xl font-bold ${totalGain >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                  {totalGain >= 0 ? "+" : ""}${totalGain.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </p>
                <span className={`text-sm font-medium px-2 py-0.5 rounded-full ${
                  totalGain >= 0 ? "bg-emerald-400/20 text-emerald-400" : "bg-red-400/20 text-red-400"
                }`}>
                  {totalGain >= 0 ? "+" : ""}{totalGainPct}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {holdings.length === 0 ? (
          <div className="bg-navy-light rounded-2xl p-10 text-center">
            <p className="text-white/50">You haven't made any investments yet.</p>
            <p className="text-white/30 text-sm mt-1">Head to the Investment tab to get started.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {holdings.map((h) => {
              const gain = h.current - h.invested
              const gainPct = ((gain / h.invested) * 100).toFixed(1)
              const up = gain >= 0

              return (
                <div key={h.id} className="bg-navy-light rounded-2xl p-5 flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-4 min-w-[200px]">
                    <div className={`w-11 h-11 rounded-xl ${h.color} flex items-center justify-center text-lg shrink-0`}>
                      {h.icon}
                    </div>
                    <div>
                      <p className="text-white font-medium">{h.name}</p>
                      <p className="text-white/40 text-xs">Invested ${h.invested.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                    </div>
                  </div>

                  <div className="w-24 h-10 shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={h.history}>
                        <Line type="monotone" dataKey="v" stroke={up ? "#34d399" : "#f87171"} strokeWidth={1.5} dot={false} isAnimationActive={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                 <div className="text-right min-w-[120px]">
                  <p className="text-white font-semibold">${h.current.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                  <p className={`text-xs font-medium ${up ? "text-emerald-400" : "text-red-400"}`}>
                    {up ? "+" : ""}${gain.toLocaleString(undefined, { minimumFractionDigits: 2 })} ({up ? "+" : ""}{gainPct}%)
                  </p>
                </div>

                <button
                  onClick={async () => {
                    if (withdrawingId === h.id) return
                    setWithdrawingId(h.id)
                    await withdraw(h.id, h.current)
                    setWithdrawingId(null)
                  }}
                  disabled={withdrawingId === h.id}
                  className="px-4 py-2 rounded-full bg-navy text-white/70 text-sm font-medium hover:bg-white/10 hover:text-white transition-colors shrink-0 disabled:opacity-50"
                >
                  {withdrawingId === h.id ? "Processing..." : "Uninvest"}
                </button>              
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default Portfolio