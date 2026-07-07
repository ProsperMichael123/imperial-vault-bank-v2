import { LineChart, Line, ResponsiveContainer } from 'recharts'

const stocks = [
  {
    symbol: "AAPL", name: "Apple", price: "$148.32", change: "-0.92%", up: false,
    logo: "🍎", data: [{ v: 10 }, { v: 8 }, { v: 12 }, { v: 6 }, { v: 9 }, { v: 5 }, { v: 7 }],
  },
  {
    symbol: "META", name: "Meta", price: "$337.17", change: "-0.45%", up: false,
    logo: "Ⓜ️", data: [{ v: 9 }, { v: 11 }, { v: 7 }, { v: 10 }, { v: 6 }, { v: 8 }, { v: 6 }],
  },
  {
    symbol: "AMZN", name: "Amazon", price: "$172.58", change: "+1.87%", up: true,
    logo: "🅰️", data: [{ v: 5 }, { v: 6 }, { v: 8 }, { v: 7 }, { v: 10 }, { v: 9 }, { v: 12 }],
  },
  {
    symbol: "MSFT", name: "Microsoft", price: "$382.30", change: "+0.64%", up: true,
    logo: "🪟", data: [{ v: 6 }, { v: 7 }, { v: 9 }, { v: 8 }, { v: 11 }, { v: 10 }, { v: 13 }],
  },
]

function Watchlist() {
  return (
    <div className="bg-navy-light rounded-2xl p-6 flex items-center gap-6 overflow-x-auto">
      <span className="text-white/50 text-sm font-medium shrink-0">Watchlist</span>

      <div className="flex items-center gap-8 flex-1 min-w-max">
        {stocks.map((stock, i) => (
          <div key={stock.symbol} className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-base shrink-0">
                {stock.logo}
              </div>
              <div>
                <p className="text-white font-medium text-sm">{stock.symbol}</p>
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-white/70">{stock.price}</span>
                  <span className={stock.up ? "text-emerald-400" : "text-red-400"}>
                    {stock.change}
                  </span>
                </div>
              </div>
              <div className="w-16 h-8 hidden sm:block">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={stock.data}>
                    <Line
                      type="monotone"
                      dataKey="v"
                      stroke={stock.up ? "#34d399" : "#f87171"}
                      strokeWidth={1.5}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            {i < stocks.length - 1 && <div className="w-px h-8 bg-white/10 shrink-0"></div>}
          </div>
        ))}
      </div>

      <button className="w-9 h-9 rounded-full bg-navy flex items-center justify-center text-white/60 hover:text-white transition-colors shrink-0">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  )
}

export default Watchlist