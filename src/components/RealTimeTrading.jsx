function RealTimeTrading() {
  return (
    <section className="px-4 md:px-8 py-12 md:py-16 space-y-16 md:space-y-24">
      {/* Row 1: Chart card + text */}
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="relative max-w-sm">
          <div className="absolute -top-4 -left-4 w-full h-full bg-gold/20 rounded-3xl"></div>
          <div className="relative bg-navy rounded-3xl p-6 text-white">
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold">135.76</span>
              <span className="text-emerald-400 text-sm font-medium">+1.25% · $1.73</span>
            </div>
            <svg viewBox="0 0 300 100" className="w-full h-24 mt-4">
              <polyline
                points="0,60 20,55 40,70 60,50 80,65 100,40 120,55 140,30 160,45 180,20 200,35 220,15 240,30 260,10 280,25 300,15"
                fill="none"
                stroke="#C9A227"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>

        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-navy">Trade in Real Time</h2>
          <p className="mt-5 text-slate-500 max-w-md">
            No more waiting. Your orders are executed immediately, and the
            price of every security updates by the second — Imperial Vault
            always shows you the most current picture of your wealth.
          </p>
        </div>
      </div>

      {/* Row 2: Text + floating stock cards */}
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-navy">
            100,000+ Assets in One Platform
          </h2>
          <p className="mt-5 text-slate-500 max-w-md">
            Trade through Imperial Vault and gain access to thousands of
            financial markets around the world, using institutional-grade
            investment tools built for every kind of investor.
          </p>
        </div>

        <div className="relative h-56 md:h-64 mt-8 md:mt-0">
          <div className="absolute top-0 right-4 w-11/12 bg-white border border-navy/10 rounded-2xl p-4 shadow-md flex items-center justify-between">
            <div>
              <p className="text-navy font-medium text-sm">Apple Inc.</p>
              <p className="text-slate-400 text-xs">AAPL</p>
            </div>
            <p className="text-emerald-600 font-semibold text-sm">$1,882.03</p>
          </div>
          <div className="absolute top-20 right-0 w-11/12 bg-white border border-navy/10 rounded-2xl p-4 shadow-md flex items-center justify-between">
            <div>
              <p className="text-navy font-medium text-sm">Microsoft Corp.</p>
              <p className="text-slate-400 text-xs">MSFT</p>
            </div>
            <p className="text-red-500 font-semibold text-sm">$1,402.71</p>
          </div>
          <div className="absolute top-40 right-8 w-11/12 bg-white border border-navy/10 rounded-2xl p-4 shadow-md flex items-center justify-between">
            <div>
              <p className="text-navy font-medium text-sm">Dropbox Inc.</p>
              <p className="text-slate-400 text-xs">DBX</p>
            </div>
            <p className="text-emerald-600 font-semibold text-sm">$669.12</p>
          </div>
          <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-gold/20 rounded-full blur-2xl"></div>
        </div>
      </div>
    </section>
  )
}

export default RealTimeTrading