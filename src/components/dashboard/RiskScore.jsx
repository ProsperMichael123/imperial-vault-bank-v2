import { usePortfolio } from '../../context/PortfolioContext'

function RiskScore() {
  const { holdings } = usePortfolio()
  const totalCurrent = holdings.reduce((sum, h) => sum + h.current, 0)

const weightedRisk =
    totalCurrent > 0
      ? Math.round(holdings.reduce((sum, h) => sum + (h.riskScore ?? 50) * (h.current / totalCurrent), 0))
      : 0

  const angle = (weightedRisk / 100) * 180

  const riskLabel = weightedRisk === 0 ? "No Data" : weightedRisk < 35 ? "Conservative" : weightedRisk < 65 ? "Balanced" : "Aggressive"
  const riskColor = weightedRisk < 35 ? "#34d399" : weightedRisk < 65 ? "#C4A254" : "#f87171"

  return (
    <div className="bg-navy-light rounded-2xl p-6 flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-white font-semibold">Risk Score</h3>
        <span className="text-xs font-medium px-2.5 py-1 rounded-full" style={{ backgroundColor: `${riskColor}20`, color: riskColor }}>
          {riskLabel}
        </span>
      </div>

      <div className="flex items-baseline gap-1 mb-4">
        <span className="text-3xl font-bold text-white">{weightedRisk}</span>
        <span className="text-white/40 text-sm">/100</span>
      </div>

      <div className="relative w-full flex-1 flex items-end justify-center pb-2">
        <svg viewBox="0 0 200 110" className="w-full max-w-[220px]">
          <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#16294F" strokeWidth="16" strokeLinecap="round" />
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke={riskColor}
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray={`${(weightedRisk / 100) * 251} 251`}
          />
          <circle
            cx={100 - 80 * Math.cos((angle * Math.PI) / 180)}
            cy={100 - 80 * Math.sin((angle * Math.PI) / 180)}
            r="8"
            fill="#ffffff"
            stroke={riskColor}
            strokeWidth="3"
          />
        </svg>
      </div>

      <p className="text-white/40 text-xs text-center mt-1">
        {holdings.length === 0 ? "Invest to see your risk profile" : "Weighted by portfolio allocation"}
      </p>
    </div>
  )
}

export default RiskScore