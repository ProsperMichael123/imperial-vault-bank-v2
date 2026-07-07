import { BarChart, Bar, ResponsiveContainer, Cell } from 'recharts'
import { usePortfolio } from '../../context/PortfolioContext'

const assetColors = {
  "real-estate": "#f59e0b",
  "stocks": "#10b981",
  "bonds": "#0ea5e9",
  "etfs": "#6366f1",
  "crypto": "#f97316",
  "mutual-funds": "#f43f5e",
}

function AllocationPerformance() {
  const { holdings } = usePortfolio()
  const totalCurrent = holdings.reduce((sum, h) => sum + h.current, 0)

  const data = holdings.map((h) => ({
    id: h.id,
    name: h.name,
    value: totalCurrent > 0 ? Math.round((h.current / totalCurrent) * 100) : 0,
  }))

  const topHolding = data.length > 0 ? data.reduce((a, b) => (b.value > a.value ? b : a)) : null

  return (
    <div className="bg-navy-light rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white font-semibold">Allocation Performance</h3>
        <span className="text-white/40 text-xs">By current value</span>
      </div>

      {data.length === 0 ? (
        <div className="h-40 flex items-center justify-center text-white/40 text-sm text-center px-4">
          Invest in an asset class to see your allocation breakdown here.
        </div>
      ) : (
        <div className="h-40 relative">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} barGap={8}>
              <Bar dataKey="value" radius={[10, 10, 10, 10]}>
                {data.map((entry, i) => (
                  <Cell key={i} fill={assetColors[entry.id] ?? "#3A4D74"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          {topHolding && (
            <div
              className="absolute top-2 text-navy text-xs font-semibold px-2.5 py-1 rounded-lg"
              style={{
                left: `${(data.findIndex((d) => d.id === topHolding.id) + 0.5) * (100 / data.length)}%`,
                transform: "translateX(-50%)",
                backgroundColor: assetColors[topHolding.id] ?? "#3A4D74",
              }}
            >
              {topHolding.value}%
            </div>
          )}
        </div>
      )}

      {data.length > 0 && (
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3">
          {data.map((d) => (
            <div key={d.id} className="flex items-center gap-1.5 text-xs text-white/50">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: assetColors[d.id] ?? "#3A4D74" }}></span>
              {d.name} ({d.value}%)
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AllocationPerformance