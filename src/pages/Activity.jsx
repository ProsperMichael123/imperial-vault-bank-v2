import { useState } from 'react'
import DashboardNavbar from '../components/dashboard/DashboardNavbar'
import { usePortfolio } from '../context/PortfolioContext'

const statusStyles = {
  Successful: "bg-emerald-400/20 text-emerald-400",
  Pending: "bg-gold/20 text-gold",
  Unsuccessful: "bg-red-400/20 text-red-400",
}

function Activity() {
  const { transactions, updateTransactionStatus } = usePortfolio()
  const [typeFilter, setTypeFilter] = useState("All")
  const [statusFilter, setStatusFilter] = useState("All")

  const filtered = transactions.filter((t) => {
    const typeMatch = typeFilter === "All" || t.type === typeFilter
    const statusMatch = statusFilter === "All" || t.status === statusFilter
    return typeMatch && statusMatch
  })

  return (
    <div className="min-h-screen bg-navy p-4 md:p-6 space-y-4">
      <DashboardNavbar />

      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">Activity</h1>
        <p className="text-white/50 text-sm mb-6">All your deposits and withdrawals in one place</p>

        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="flex items-center gap-1 bg-navy-light rounded-full p-1">
            {["All", "Deposit", "Withdrawal"].map((t) => (
              <button
                key={t}
                onClick={() => setTypeFilter(t)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  typeFilter === t ? "bg-gold text-navy" : "text-white/60 hover:text-white"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 bg-navy-light rounded-full p-1">
            {["All", "Successful", "Pending", "Unsuccessful"].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  statusFilter === s ? "bg-white text-navy" : "text-white/60 hover:text-white"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-navy-light rounded-2xl overflow-hidden">
          {filtered.length === 0 ? (
            <p className="text-white/40 text-center py-12 text-sm">
              {transactions.length === 0
                ? "No transactions yet. Make a deposit or withdrawal to see it here."
                : "No transactions match these filters."}
            </p>
          ) : (
            filtered.map((t, i) => (
              <div
                key={t.id}
                className={`flex items-center justify-between gap-4 px-6 py-4 flex-wrap ${
                  i !== filtered.length - 1 ? "border-b border-white/5" : ""
                }`}
              >
                <div className="flex items-center gap-4 min-w-[180px]">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0 ${
                    t.type === "Deposit" ? "bg-emerald-500/20 text-emerald-400" : "bg-orange-500/20 text-orange-400"
                  }`}>
                    {t.type === "Deposit" ? "↓" : "↑"}
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">{t.type}</p>
                    <p className="text-white/40 text-xs">{t.method}</p>
                  </div>
                </div>

                <p className="text-white/50 text-sm min-w-[90px]">{t.date}</p>

                <p className={`font-semibold text-sm min-w-[80px] ${
                  t.type === "Deposit" ? "text-emerald-400" : "text-white"
                }`}>
                  {t.type === "Deposit" ? "+" : "-"}${t.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </p>

                <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[t.status]}`}>
                  {t.status}
                </span>

                {t.status === "Pending" && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateTransactionStatus(t.id, "Successful")}
                      className="px-3 py-1.5 rounded-full bg-emerald-400/20 text-emerald-400 text-xs font-medium hover:bg-emerald-400/30 transition-colors"
                    >
                      Mark Successful
                    </button>
                    <button
                      onClick={() => updateTransactionStatus(t.id, "Unsuccessful")}
                      className="px-3 py-1.5 rounded-full bg-red-400/20 text-red-400 text-xs font-medium hover:bg-red-400/30 transition-colors"
                    >
                      Mark Failed
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Activity