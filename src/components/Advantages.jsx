function Advantages() {
  const items = [
    {
      title: "Smooth Onboarding",
      desc: "No branch visit required — your account is verified and active within 24 hours.",
      cta: "Open an Account",
      color: "gold",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5-5 5M6 12h12" />
        </svg>
      ),
    },
    {
      title: "24/7 Advisory Support",
      desc: "Our wealth advisory team is available around the clock, wherever you are.",
      cta: "Ask a Question",
      color: "sky",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: "Low, Transparent Fees",
      desc: "Competitive rates on every transaction — no hidden charges, ever.",
      cta: "Explore Pricing",
      color: "emerald",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V6m0 10v2m9-8a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: "Invest Any Amount",
      desc: "No minimum balance required. Start building your portfolio at any scale.",
      cta: "Start Now",
      color: "coral",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      ),
    },
  ]

const colorMap = {
    gold: {
      bg: "bg-gold",
      text: "text-gold",
      iconText: "text-navy",
      cardBg: "bg-gold/25",
      border: "border-gold/40",
    },
    sky: {
      bg: "bg-sky-500",
      text: "text-sky-500",
      iconText: "text-white",
      cardBg: "bg-sky-100",
      border: "border-sky-300",
    },
    emerald: {
      bg: "bg-emerald-500",
      text: "text-emerald-500",
      iconText: "text-white",
      cardBg: "bg-emerald-100",
      border: "border-emerald-300",
    },
    coral: {
      bg: "bg-orange-500",
      text: "text-orange-500",
      iconText: "text-white",
      cardBg: "bg-orange-100",
      border: "border-orange-300",
    },
  }

  return (
    <section className="px-4 md:px-8 py-12 md:py-16">
      <div className="max-w-lg mb-12">
        <h2 className="text-4xl font-bold text-navy">Advantages</h2>
        <p className="mt-4 text-slate-500">
          We listen to our clients and continuously refine the platform
          around what matters most to them.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, i) => {
          const c = colorMap[item.color]
          return (
            <div
              key={i}
              className={`rounded-3xl p-7 border-2 ${c.cardBg} ${c.border} hover:-translate-y-2 hover:shadow-xl transition-all duration-300`}
            >
              <div className={`w-12 h-12 rounded-2xl ${c.bg} ${c.iconText} flex items-center justify-center shadow-md`}>
                {item.icon}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
              <button className={`mt-5 px-4 py-2 rounded-full bg-navy text-white text-sm font-medium hover:${c.text} transition-colors`}>
                {item.cta}
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Advantages