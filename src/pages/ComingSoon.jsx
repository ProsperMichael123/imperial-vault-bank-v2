import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import AnimatedSection from '../components/AnimatedSection'

const upcomingFeatures = [
  { icon: "📱", title: "Mobile App", desc: "Native iOS and Android apps for managing your portfolio on the go.", status: "In Development" },
  { icon: "🔐", title: "Two-Factor Authentication", desc: "Extra account security via authenticator app or SMS verification.", status: "Coming Soon" },
  { icon: "🤖", title: "AI Portfolio Assistant", desc: "Get personalized suggestions on rebalancing and diversification.", status: "Planned" },
  { icon: "💳", title: "Imperial Vault Card", desc: "A debit card linked directly to your account balance and rewards.", status: "Planned" },
  { icon: "🌍", title: "Multi-Currency Support", desc: "Hold and invest in multiple currencies without conversion friction.", status: "Planned" },
  { icon: "📊", title: "Tax Document Center", desc: "Auto-generated tax statements and exportable transaction history.", status: "In Development" },
]

const statusStyles = {
  "In Development": "bg-emerald-100 text-emerald-700",
  "Coming Soon": "bg-gold/20 text-gold-light",
  "Planned": "bg-slate-100 text-slate-500",
}

function ComingSoon() {
  return (
    <div className="min-h-screen bg-offwhite">
      <Navbar />

      <AnimatedSection>
        <section className="px-4 md:px-8 py-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-navy max-w-2xl mx-auto leading-tight">
            What's Next for Imperial Vault
          </h1>
          <p className="mt-4 text-slate-500 max-w-lg mx-auto">
            We're constantly building. Here's a look at what's shipping soon.
          </p>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section className="px-4 md:px-8 py-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {upcomingFeatures.map((f) => (
              <div key={f.title} className="bg-white border border-navy/10 rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-navy/5 flex items-center justify-center text-xl">
                    {f.icon}
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusStyles[f.status]}`}>
                    {f.status}
                  </span>
                </div>
                <h3 className="text-navy font-semibold mt-4">{f.title}</h3>
                <p className="text-slate-500 text-sm mt-2">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section className="px-4 md:px-8 py-14 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-navy max-w-md mx-auto">
            Have a feature you'd love to see?
          </h2>
          <button className="mt-5 px-8 py-4 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-colors">
            Share Feedback
          </button>
        </section>
      </AnimatedSection>

      <Footer />
    </div>
  )
}

export default ComingSoon