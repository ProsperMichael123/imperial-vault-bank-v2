import DashboardNavbar from '../components/dashboard/DashboardNavbar'

const guideSections = [
  {
    title: "Dashboard Overview",
    desc: "Your home base — see your Total Profits, portfolio value chart, and quick balance summary at a glance.",
    icon: "🏠",
  },
  {
    title: "Investment Tab",
    desc: "Browse asset classes (Real Estate, Stocks, Bonds, ETFs, Crypto, Mutual Funds), tap a card, enter an amount, and confirm to invest instantly from your account balance.",
    icon: "📈",
  },
  {
    title: "Portfolio Tab",
    desc: "Track each holding's performance in real time. Use \"Uninvest\" on any holding to liquidate it back into your account balance.",
    icon: "💼",
  },
  {
    title: "Deposit",
    desc: "Fund your account via BTC, ETH, or USDT. Send crypto to the shown address, then confirm the amount — it appears as Pending until an admin approves it.",
    icon: "⬇️",
  },
  {
    title: "Withdraw",
    desc: "Cash out via crypto or bank transfer. Submitted requests show as Pending in Activity until reviewed and approved.",
    icon: "⬆️",
  },
  {
    title: "Activity Tab",
    desc: "A full log of every deposit and withdrawal, filterable by type and status — Pending, Successful, or Unsuccessful.",
    icon: "🕒",
  },
  {
    title: "Profile",
    desc: "Update your personal details, change your password, and manage notification preferences.",
    icon: "👤",
  },
  {
    title: "Notifications",
    desc: "The bell icon in the navbar shows updates whenever your deposits or withdrawals are reviewed.",
    icon: "🔔",
  },
]

function DashboardGuide() {
  return (
    <div className="min-h-screen bg-navy p-4 md:p-6 space-y-4">
      <DashboardNavbar />

      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">Dashboard Guide</h1>
        <p className="text-white/50 text-sm mb-8">A quick walkthrough of everything you can do here</p>

        <div className="space-y-4">
          {guideSections.map((s) => (
            <div key={s.title} className="bg-navy-light rounded-2xl p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-gold/20 flex items-center justify-center text-xl shrink-0">
                {s.icon}
              </div>
              <div>
                <h3 className="text-white font-semibold">{s.title}</h3>
                <p className="text-white/50 text-sm mt-1.5">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DashboardGuide