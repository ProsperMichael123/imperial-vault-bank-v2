import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import AnimatedSection from '../components/AnimatedSection'

const investmentTypes = [
  {
    id: "real-estate", name: "Real Estate", icon: "🏢", color: "bg-amber-500",
    returns: "20 - 28% / yr", risk: "Moderate",
    desc: "Fractional ownership in commercial and residential properties across major markets, professionally managed and vetted by our real estate team.",
  },
  {
    id: "stocks", name: "Stocks & Equities", icon: "📈", color: "bg-emerald-500",
    returns: "15 - 35% / yr", risk: "Moderate - High",
    desc: "Direct access to global equity markets, from blue-chip dividend payers to high-growth companies, selected through fundamental analysis.",
  },
  {
    id: "bonds", name: "Bonds & Fixed Income", icon: "📜", color: "bg-sky-500",
    returns: "7 - 13% / yr", risk: "Low",
    desc: "Government and investment-grade corporate bonds offering predictable, stable returns — the ballast of a well-built portfolio.",
  },
  {
    id: "etfs", name: "ETFs & Index Funds", icon: "📊", color: "bg-indigo-500",
    returns: "12 - 23% / yr", risk: "Low - Moderate",
    desc: "Diversified baskets of assets tracking major indices, giving broad market exposure with lower volatility and fees.",
  },
  {
    id: "crypto", name: "Digital Assets", icon: "◈", color: "bg-orange-500",
    returns: "Variable (typically 30 - 50%+ / yr)", risk: "High",
    desc: "Curated exposure to major cryptocurrencies through managed portfolios, with cold-storage custody for security.",
  },
  {
    id: "mutual-funds", name: "Mutual Funds", icon: "🗂", color: "bg-rose-500",
    returns: "12 - 21% / yr", risk: "Moderate",
    desc: "Professionally managed pooled funds spanning multiple asset classes, ideal for hands-off, diversified investing.",
  },
]

const managementSteps = [
  {
    step: "01",
    title: "Risk Assessment",
    desc: "Every portfolio starts with understanding your goals, timeline, and risk tolerance — captured during signup and refined over time.",
  },
  {
    step: "02",
    title: "Diversified Allocation",
    desc: "Funds are spread across asset classes based on your profile, reducing exposure to any single market's volatility.",
  },
  {
    step: "03",
    title: "Active Monitoring",
    desc: "Our systems track performance in real time, rebalancing allocations as market conditions shift.",
  },
  {
    step: "04",
    title: "Transparent Reporting",
    desc: "Every gain, fee, and transaction is visible in your dashboard — no hidden costs, no black-box decisions.",
  },
]

function Markets() {
  return (
    <div className="min-h-screen bg-offwhite">
      <Navbar />

      <AnimatedSection>
        <section className="px-4 md:px-8 py-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-navy max-w-2xl mx-auto leading-tight">
            Markets We Give You Access To
          </h1>
          <p className="mt-4 text-slate-500 max-w-lg mx-auto">
            From real estate to digital assets, explore the investment options available
            through Imperial Vault — and how we manage them to work for you.
          </p>
        </section>
      </AnimatedSection>

      {/* Investment type cards */}
      <AnimatedSection>
        <section className="px-4 md:px-8 py-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {investmentTypes.map((t) => (
              <div
                key={t.id}
                className="bg-white border border-navy/10 rounded-2xl p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-2xl ${t.color} flex items-center justify-center text-xl`}>
                  {t.icon}
                </div>
                <h3 className="text-navy font-semibold text-lg mt-4">{t.name}</h3>
                <p className="text-slate-500 text-sm mt-2 leading-relaxed">{t.desc}</p>
                <div className="flex items-center justify-between mt-5 pt-5 border-t border-navy/10">
                  <div>
                    <p className="text-slate-400 text-xs">Est. Return</p>
                    <p className="text-emerald-600 text-sm font-semibold">{t.returns}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs">Risk</p>
                    <p className="text-navy text-sm font-medium">{t.risk}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      {/* How we manage funds */}
      <AnimatedSection>
        <section className="px-4 md:px-8 py-14">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-bold text-navy">How We Manage Your Funds</h2>
              <p className="mt-4 text-slate-500 max-w-md">
                Imperial Vault doesn't just hold your money — it puts it to work through
                a disciplined, transparent process designed to balance growth and protection.
              </p>
            </div>
            <div className="rounded-3xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80"
                alt="Fund management"
                className="w-full h-64 object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {managementSteps.map((s) => (
              <div key={s.step} className="bg-white border border-navy/10 rounded-2xl p-6">
                <span className="text-gold font-bold text-2xl">{s.step}</span>
                <h3 className="text-navy font-semibold mt-3">{s.title}</h3>
                <p className="text-slate-500 text-sm mt-2">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection>
        <section className="px-4 md:px-8 py-14 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-navy max-w-lg mx-auto">
            Ready to see your money grow?
          </h2>
          <button className="mt-5 px-8 py-4 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-colors">
            Open an Account
          </button>
        </section>
      </AnimatedSection>

      <Footer />
    </div>
  )
}

export default Markets