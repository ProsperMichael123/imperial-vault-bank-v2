function FeatureHighlights() {
  return (
    <section className="px-4 md:px-8 py-12 md:py-16">
      <h2 className="text-3xl md:text-4xl font-bold text-navy mb-8 md:mb-10 max-w-lg">
        Get the Most Out of Your Wealth
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Card 1 */}
        <div className="bg-offwhite border border-navy/10 rounded-3xl p-10 relative overflow-hidden min-h-[280px] flex flex-col justify-between">
          <div className="relative z-10">
            <h3 className="text-2xl font-semibold text-navy">
              Dedicated Portfolio Management
            </h3>
            <p className="mt-3 text-slate-500 max-w-xs">
              A personal advisor curates and rebalances your investments
              across every asset class you hold.
            </p>
          </div>
          <a
            href="#services"
            className="relative z-10 mt-6 inline-flex items-center gap-2 text-navy font-medium hover:gap-3 transition-all"
          >
            Read More <span>→</span>
          </a>
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-gold/20 rounded-full blur-2xl"></div>
        </div>

        {/* Card 2 */}
        <div className="bg-offwhite border border-navy/10 rounded-3xl p-10 relative overflow-hidden min-h-[280px] flex flex-col justify-between">
          <div className="relative z-10">
            <h3 className="text-2xl font-semibold text-navy">
              Full Analytics, Real-Time Insight
            </h3>
            <p className="mt-3 text-slate-500 max-w-xs">
              Track performance, stress-test strategies, and see exactly
              where every dollar of yours is working.
            </p>
          </div>
          <a
            href="#insights"
            className="relative z-10 mt-6 inline-flex items-center gap-2 text-navy font-medium hover:gap-3 transition-all"
          >
            Read More <span>→</span>
          </a>
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-navy/10 rounded-full blur-2xl"></div>
        </div>
      </div>
    </section>
  )
}

export default FeatureHighlights