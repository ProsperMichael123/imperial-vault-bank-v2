function Hero() {
  return (
   <section className="px-4 md:px-8 py-6">
      <div className="bg-navy rounded-3xl md:rounded-[2.5rem] px-6 md:px-16 py-12 md:py-24 relative overflow-hidden">
        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left: Text */}
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white leading-tight">
              Wealth, Guarded.
              <br />
              <span className="text-gold">Growth, Guaranteed.</span>
            </h1>
            <p className="mt-6 text-lg text-white/70 max-w-md">
              Imperial Vault gives you the tools, insight, and security to grow
              your capital with confidence — backed by decades of trusted
              banking expertise.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <button className="px-7 py-3.5 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-colors">
                Open an Account
              </button>
              <button className="px-7 py-3.5 rounded-full border border-white/30 text-white font-medium hover:bg-white/10 transition-colors">
                See How It Works
              </button>
            </div>
          </div>

          {/* Right: Dashboard mockup card */}
          <div className="relative">
            <div className="bg-offwhite rounded-3xl p-6 shadow-2xl max-w-sm mx-auto">
              <p className="text-sm text-slate-500 mb-4">Portfolio Overview</p>
              <p className="text-3xl font-bold text-navy">$284,650.12</p>
              <p className="text-gold font-medium text-sm mt-1">+4.82% this month</p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between bg-white rounded-xl p-3">
                  <span className="text-charcoal font-medium">Equities</span>
                  <span className="text-navy font-semibold">$142,300</span>
                </div>
                <div className="flex items-center justify-between bg-white rounded-xl p-3">
                  <span className="text-charcoal font-medium">Fixed Income</span>
                  <span className="text-navy font-semibold">$98,120</span>
                </div>
                <div className="flex items-center justify-between bg-white rounded-xl p-3">
                  <span className="text-charcoal font-medium">Alternative Assets</span>
                  <span className="text-navy font-semibold">$44,230</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative background glow */}
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-gold/10 rounded-full blur-3xl"></div>
      </div>
    </section>
  )
}

export default Hero