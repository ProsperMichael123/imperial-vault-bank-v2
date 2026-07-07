import { usePortfolio } from '../../context/PortfolioContext'

function IndustryInsights() {
  const { holdings } = usePortfolio()

  const getInsight = () => {
    if (holdings.length === 0) {
      return "Start investing to unlock personalized insights about your portfolio's performance and diversification."
    }

    const totalCurrent = holdings.reduce((sum, h) => sum + h.current, 0)
    const best = holdings.reduce((a, b) => (b.current - b.invested > a.current - a.invested ? b : a))
    const bestGainPct = (((best.current - best.invested) / best.invested) * 100).toFixed(1)
    const topShare = Math.round((best.current / totalCurrent) * 100)

    if (holdings.length === 1) {
      return `Your ${best.name} position is up ${bestGainPct}% since investing. Consider diversifying into other asset classes to help manage risk.`
    }

    if (topShare > 60) {
      return `${best.name} makes up ${topShare}% of your portfolio and is currently your top performer (+${bestGainPct}%). Your allocation is fairly concentrated — spreading investments further could reduce overall risk.`
    }

    return `${best.name} is your best performing asset, up ${bestGainPct}% since investing. Your portfolio is diversified across ${holdings.length} asset classes.`
  }

  return (
    <div className="bg-navy-light rounded-2xl p-6 flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-gold">✦</span>
        <h3 className="text-white font-semibold">Portfolio Insights</h3>
      </div>

      <p className="text-white/60 text-sm leading-relaxed">
        {getInsight()}
      </p>

      <a href="/dashboard/portfolio" className="mt-4 text-gold text-sm font-medium hover:text-gold-light transition-colors self-start">
        View full portfolio →
      </a>
    </div>
  )
}

export default IndustryInsights