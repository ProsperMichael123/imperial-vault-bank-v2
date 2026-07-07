function Partners() {
  const partners = ["NYSE", "VISA", "SWIFT", "NASDAQ", "Mastercard", "Bloomberg", "FDIC", "AMEX"]

  return (
    <section className="px-4 md:px-8 py-12 md:py-16 text-center">
      <h2 className="text-4xl font-bold text-navy">Our Partners</h2>
      <p className="mt-4 text-slate-500 max-w-md mx-auto">
        The largest banks, funds, and exchanges from around the world
        cooperate with us.
      </p>

      <div className="mt-12 flex flex-wrap justify-center gap-5">
        {partners.map((name, i) => (
          <div
            key={i}
            className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-offwhite border border-navy/10 flex items-center justify-center text-navy font-bold text-xs md:text-sm hover:border-gold/50 hover:shadow-md transition-all"
          >
            {name}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Partners