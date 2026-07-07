import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AreaChart, Area, XAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { usePortfolio } from '../../context/PortfolioContext'

const ranges = ["1D", "1W", "1M", "3M", "1Y", "All"]

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-navy/90 backdrop-blur rounded-xl px-4 py-3 border border-white/10">
        <div className="flex items-center justify-between gap-6 text-sm">
          <span className="text-white/60">{label}</span>
          <span className="text-white font-semibold">
            ${payload[0].value.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </span>
        </div>
      </div>
    )
  }
  return null
}

function PortfolioPerformance() {
  const { accountBalance, holdings } = usePortfolio()
  const [activeRange, setActiveRange] = useState("1Y")

  const totalInvested = holdings.reduce((sum, h) => sum + h.invested, 0)
  const totalCurrent = holdings.reduce((sum, h) => sum + h.current, 0)
  const totalGain = totalCurrent - totalInvested
  const totalGainPct = totalInvested > 0 ? ((totalGain / totalInvested) * 100).toFixed(1) : "0.0"
  const netWorth = accountBalance + totalCurrent

  // Build a combined net-worth-over-time series by summing each holding's
  // history point-by-point, then adding the (currently constant) cash balance.
  const maxLength = Math.max(0, ...holdings.map((h) => h.history.length))
  const chartData = Array.from({ length: maxLength }, (_, i) => {
    const total = holdings.reduce((sum, h) => {
      const point = h.history[i] ?? h.history[h.history.length - 1] ?? { v: 0 }
      return sum + point.v
    }, 0)
    return { point: i + 1, value: total + accountBalance }
  })

  const netWorthChangePct =
    chartData.length > 1 && chartData[0].value > 0
      ? (((chartData[chartData.length - 1].value - chartData[0].value) / chartData[0].value) * 100).toFixed(1)
      : "0.0"

  return (
    <div className="bg-navy-light rounded-2xl p-6 md:p-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h2 className="text-xl md:text-2xl font-semibold text-white">Portfolio Assets Performance</h2>

        <div className="flex items-center gap-4">
          <Link to="/dashboard/deposit" className="flex items-center gap-2 px-4 py-2 rounded-full bg-gold text-navy text-sm font-semibold hover:bg-gold-light transition-colors">
            + Deposit
          </Link>
          <Link to="/dashboard/withdraw" className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-white text-sm font-semibold hover:bg-white/10 transition-colors">
            Withdraw
          </Link>

          <button className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-navy text-white/70 text-sm hover:text-white transition-colors">
            Filters
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[320px_1fr] gap-6">
        {/* Left panel */}
        <div>
          <p className="text-white/50 text-sm">Total Profits</p>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-3xl md:text-4xl font-bold text-white">
              ${totalGain.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <span className={`flex items-center gap-1 text-sm font-medium px-2.5 py-1 rounded-full ${
              totalGain >= 0 ? "bg-emerald-400/20 text-emerald-400" : "bg-red-400/20 text-red-400"
            }`}>
              {totalGain >= 0 ? "↗" : "↘"} {totalGainPct}%
            </span>
          </div>

          {holdings.length === 0 ? (
            <div className="bg-navy rounded-xl p-4 mt-6">
              <p className="text-white/50 text-sm">No investments yet.</p>
              <Link to="/dashboard/investment" className="text-gold text-sm font-medium hover:text-gold-light transition-colors">
                Start investing →
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 mt-6">
              {holdings.slice(0, 4).map((h) => {
                const up = h.current >= h.invested
                return (
                  <div key={h.id} className="bg-navy rounded-xl p-4">
                    <div className="flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${up ? "bg-emerald-400" : "bg-red-400"}`}></span>
                      <span className="text-white/50 text-sm truncate">{h.name}</span>
                    </div>
                    <p className="text-white font-semibold mt-1.5">
                      ${h.current.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Right panel: Chart */}
        <div className="bg-gold rounded-2xl p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-navy/70 text-sm font-medium">Portfolio Value</p>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-2xl md:text-3xl font-bold text-navy">
                  ${netWorth.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                <span className="flex items-center gap-1 bg-navy/10 text-navy text-sm font-medium px-2.5 py-1 rounded-full">
                  {netWorthChangePct >= 0 ? "↗" : "↙"} {netWorthChangePct}%
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 bg-navy/10 rounded-full p-1">
              {ranges.map((r) => (
                <button
                  key={r}
                  onClick={() => setActiveRange(r)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    activeRange === r ? "bg-navy text-white" : "text-navy/60 hover:text-navy"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 h-64">
            {chartData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-navy/50 text-sm">
                Your portfolio value will appear here once you invest.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0B1C3D" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#0B1C3D" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="point" axisLine={false} tickLine={false} tick={{ fill: "#0B1C3D", fontSize: 12, opacity: 0.6 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="value" stroke="#0B1C3D" strokeWidth={2.5} fill="url(#chartFill)" isAnimationActive={false} />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PortfolioPerformance