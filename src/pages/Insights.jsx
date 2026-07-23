import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import AnimatedSection from '../components/AnimatedSection'

const articles = [
 {
    category: "Market Trends",
    title: "Why Diversification Still Matters in Volatile Markets",
    desc: "A look at how spreading investments across asset classes helped portfolios weather recent market swings.",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=800&q=80",
    readTime: "5 min read",
  },
  {
    category: "Retirement",
    title: "Building a Retirement Plan That Adjusts With You",
    desc: "How to structure long-term investments that evolve as your risk tolerance and goals change over decades.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
    readTime: "7 min read",
  },
  {
    category: "Digital Assets",
    title: "Understanding Risk in Crypto Portfolios",
    desc: "Digital assets can offer strong upside — here's how to size that exposure responsibly within a broader portfolio.",
    image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=800&q=80",
    readTime: "6 min read",
  },
  {
    category: "Real Estate",
    title: "The Case for Fractional Real Estate Ownership",
    desc: "Why fractional property investment is opening real estate returns to a wider range of investors.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
    readTime: "4 min read",
  },
  {
    category: "Fundamentals",
    title: "Reading Your Risk Score: What It Actually Means",
    desc: "A breakdown of how your portfolio's risk score is calculated and what it signals about your allocation.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
    readTime: "5 min read",
  },
  {
    category: "Tax Strategy",
    title: "Tax-Efficient Investing: A Primer",
    desc: "Simple structuring choices that can meaningfully reduce the tax drag on long-term investment growth.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
    readTime: "8 min read",
  },
]

function Insights() {
  return (
    <div className="min-h-screen bg-offwhite">
      <Navbar />

      <AnimatedSection>
        <section className="px-4 md:px-8 py-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-navy max-w-2xl mx-auto leading-tight">
            Insights to Help You Invest Smarter
          </h1>
          <p className="mt-4 text-slate-500 max-w-lg mx-auto">
            Market perspective, strategy breakdowns, and practical guidance from the
            Imperial Vault research desk.
          </p>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section className="px-4 md:px-8 py-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((a) => (
              <div
                key={a.title}
                className="bg-white border border-navy/10 rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                <img src={a.image} alt={a.title} className="w-full h-44 object-cover" loading="lazy" />
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-gold font-semibold">{a.category}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-400">{a.readTime}</span>
                  </div>
                  <h3 className="text-navy font-semibold mt-2 leading-snug">{a.title}</h3>
                  <p className="text-slate-500 text-sm mt-2">{a.desc}</p>
                  <button className="mt-4 text-navy text-sm font-medium hover:text-gold transition-colors">
                    Read More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      {/* Newsletter CTA */}
      <AnimatedSection>
        <section className="px-4 md:px-8 py-14">
          <div className="bg-navy rounded-3xl px-8 md:px-16 py-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white max-w-md mx-auto">
              Get market insights delivered to your inbox
            </h2>
            <p className="text-white/60 text-sm mt-3 max-w-sm mx-auto">
              One email a week. No noise, just what matters for your portfolio.
            </p>
            <form className="mt-6 flex items-center justify-center gap-2 max-w-sm mx-auto bg-white/10 rounded-full pl-4 pr-1 py-1">
              <input
                type="email"
                placeholder="Your e-mail"
                className="bg-transparent text-white placeholder-white/40 text-sm flex-1 outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-gold text-navy text-sm font-semibold hover:bg-gold-light transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </AnimatedSection>

      <Footer />
    </div>
  )
}

export default Insights