function DarkBanner() {
  return (
    <section className="px-4 md:px-8 py-8">
     <div className="bg-navy rounded-3xl md:rounded-[2.5rem] px-6 md:px-16 py-12 md:py-20 relative overflow-hidden">
        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left: Text */}
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight max-w-md">
              Every Market Move,
              <br />
              <span className="text-gold">Right at Your Fingertips</span>
            </h2>
            <p className="mt-5 text-white/60 max-w-sm">
              Real-time data feeds from global exchanges keep your portfolio
              synced to the second — never miss a shift in the market.
            </p>
            <button className="mt-8 px-7 py-3.5 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-colors">
              Explore the Dashboard
            </button>
          </div>

          {/* Right: Stat card */}
          <div className="bg-white/5 backdrop-blur border border-white/10 rounded-3xl p-6 max-w-sm mx-auto w-full">
            <p className="text-sm text-white/50">Total Assets Under Management</p>
            <p className="text-4xl font-bold text-white mt-1">$2.4B+</p>
            <p className="text-gold text-sm font-medium mt-1">+12.7% year over year</p>

            <div className="mt-6 space-y-3">
              {[
                { name: "Apple Inc.", ticker: "AAPL", value: "$1,882.03", change: "+8.1%", up: true },
                { name: "Microsoft Corp.", ticker: "MSFT", value: "$1,402.71", change: "-3.2%", up: false },
                { name: "Dropbox Inc.", ticker: "DBX", value: "$669.12", change: "+11.7%", up: true },
              ].map((stock, i) => (
                <div key={i} className="flex items-center justify-between bg-white/5 rounded-xl p-3">
                  <div>
                    <p className="text-white font-medium text-sm">{stock.name}</p>
                    <p className="text-white/40 text-xs">{stock.ticker}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-semibold text-sm">{stock.value}</p>
                    <p className={`text-xs ${stock.up ? "text-emerald-400" : "text-red-400"}`}>
                      {stock.change}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative glow */}
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-gold/10 rounded-full blur-3xl"></div>
      </div>
    </section>
  )
}

export default DarkBanner