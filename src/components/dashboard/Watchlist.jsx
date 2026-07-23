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
  {
    symbol: "GOOGLE", name: "Alphabet", price: "$164.85", change: "+1.12%", up: true,
    logo: "🔍", data: [{ v: 7 }, { v: 8 }, { v: 6 }, { v: 9 }, { v: 8 }, { v: 11 }, { v: 10 }],
  },
  {
    symbol: "TSLA", name: "Tesla", price: "$248.42", change: "-2.31%", up: false,
    logo: "⚡", data: [{ v: 12 }, { v: 10 }, { v: 11 }, { v: 8 }, { v: 9 }, { v: 6 }, { v: 5 }],
  },
]

function StockItem({ stock }) {
  return (
    <div className="flex items-center gap-3 px-6 shrink-0">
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
      <div className="w-px h-8 bg-white/10 shrink-0 ml-3"></div>
    </div>
  )
}

function Watchlist() {
  // Duplicate the list so the marquee can loop seamlessly (scrolls through
  // the first copy, and by the time it reaches the second copy the visual
  // position matches the start again, creating an infinite loop illusion).
  const loopedStocks = [...stocks, ...stocks]

  return (
    <div className="bg-navy-light rounded-2xl p-6 overflow-hidden">
      <div className="flex items-center gap-6 mb-2">
        <span className="text-white/50 text-sm font-medium shrink-0">Watchlist</span>
      </div>

      <div className="relative overflow-hidden">
        <div className="flex animate-ticker-scroll hover:[animation-play-state:paused]">
          {loopedStocks.map((stock, i) => (
            <StockItem key={`${stock.symbol}-${i}`} stock={stock} />
          ))}
        </div>

        {/* Fade edges so items don't appear to cut off abruptly */}
        <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-navy-light to-transparent pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-navy-light to-transparent pointer-events-none"></div>
      </div>
    </div>
  )
}

export default Watchlist