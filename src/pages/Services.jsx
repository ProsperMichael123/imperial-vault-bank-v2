import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import AnimatedSection from '../components/AnimatedSection'

const services = [
  {
    title: "Investment Advisory",
    desc: "Get matched with the right mix of stocks, bonds, real estate, and digital assets based on your goals and risk profile — guided by data, not guesswork.",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=800&q=80",
    stat: { value: "94%", label: "client satisfaction" },
    features: ["Personalized risk assessment", "Rebalancing every quarter", "Access to a dedicated advisor"],
    reverse: false,
  },
  {
    title: "Portfolio Monitoring",
    desc: "Track every holding in real time, from daily performance to long-term growth trends, with insights that help you know exactly when to adjust your strategy.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    stat: { value: "24/7", label: "live tracking" },
    features: ["Real-time price updates", "Custom performance alerts", "Downloadable performance reports"],
    reverse: true,
  },
  {
    title: "Wealth Management",
    desc: "Dedicated advisory support for high-net-worth clients, covering estate planning, tax-efficient investing, and multi-generational wealth strategy.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=80",
    stat: { value: "$2.4B+", label: "assets managed" },
    features: ["Estate & legacy planning", "Tax-efficient structuring", "Private banking privileges"],
    reverse: false,
  },
  {
    title: "Secure Digital Custody",
    desc: "Bank-grade security for your crypto and digital assets, with multi-layer encryption and cold storage options for peace of mind.",
    image: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=800&q=80",
    stat: { value: "99.99%", label: "uptime guarantee" },
    features: ["Cold storage for digital assets", "Multi-factor authentication", "Insured custody coverage"],
    reverse: true,
  },
]

const quickServices = [
  { icon: "💼", title: "Retirement Planning", desc: "Build a tax-advantaged retirement account tailored to your timeline." },
  { icon: "🏦", title: "Business Accounts", desc: "Corporate and institutional investment accounts for growing businesses." },
  { icon: "📞", title: "24/7 Advisory Support", desc: "Speak with a real advisor anytime, anywhere in the world." },
  { icon: "🔒", title: "Fraud Protection", desc: "Real-time monitoring to flag suspicious activity before it's a problem." },
]

function Services() {
  return (
    <div className="min-h-screen bg-offwhite">
      <Navbar />

      {/* Hero */}
      <AnimatedSection>
      <section className="px-4 md:px-8 py-10 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-navy max-w-2xl mx-auto leading-tight">
          Everything You Need to Grow and Protect Your Wealth
        </h1>
        <p className="mt-4 text-slate-500 max-w-lg mx-auto">
          From investment advisory to real-time portfolio monitoring, Imperial Vault
          brings institutional-grade tools to every investor.
        </p>
      </section>
      </AnimatedSection>

      {/* Alternating service rows */}
      <section className="px-4 md:px-8 py-4 space-y-10">
        {services.map((s) => (
          <AnimatedSection key={s.title}>
          <div
            key={s.title}
            className={`grid md:grid-cols-2 gap-8 items-center ${s.reverse ? "md:[&>*:first-child]:order-2" : ""}`}
          >
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-navy">{s.title}</h2>
              <p className="mt-3 text-slate-500 max-w-md">{s.desc}</p>

              <ul className="mt-4 space-y-2">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-charcoal text-sm">
                    <span className="w-5 h-5 rounded-full bg-gold/20 text-gold flex items-center justify-center text-xs shrink-0">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-5 inline-flex items-baseline gap-2 bg-emerald-200 rounded-xl px-4 py-2.5">
                <span className="text-xl font-bold text-navy">{s.stat.value}</span>
                <span className="text-slate-500 text-sm">{s.stat.label}</span>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden">
              <img src={s.image} alt={s.title} className="w-full h-64 object-cover" loading="lazy" />
            </div>
          </div>
          </AnimatedSection>
        ))}
      </section>

      {/* Quick services grid */}
      <AnimatedSection>
      <section className="px-4 md:px-8 py-10">
        <h2 className="text-2xl md:text-3xl font-bold text-navy text-center mb-8">
          More Ways We Support You
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {quickServices.map((qs) => (
            <div key={qs.title} className="bg-offwhite border border-navy/10 rounded-2xl p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <div className="w-11 h-11 rounded-xl bg-gold/20 flex items-center justify-center text-xl">
                {qs.icon}
              </div>
              <h3 className="text-navy font-semibold mt-4">{qs.title}</h3>
              <p className="text-slate-500 text-sm mt-2">{qs.desc}</p>
            </div>
          ))}
        </div>
      </section>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection>
      <section className="px-4 md:px-8 py-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-navy max-w-lg mx-auto">
          Ready to put your money to work?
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

export default Services