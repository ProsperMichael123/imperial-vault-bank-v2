import { useState, useEffect } from 'react'
import { collection, onSnapshot, doc, updateDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { useAuth } from '../context/AuthContext'

const statusStyles = {
  Successful: "bg-emerald-400/20 text-emerald-400",
  Pending: "bg-gold/20 text-gold",
  Unsuccessful: "bg-red-400/20 text-red-400",
}

function AdminDashboard() {
  const { currentUser, logout } = useAuth()
  const [view, setView] = useState("Transactions")
  const [allPortfolios, setAllPortfolios] = useState([])
  const [userProfiles, setUserProfiles] = useState({})
  const [statusFilter, setStatusFilter] = useState("Pending")
  const [loading, setLoading] = useState(true)
  const [selectedUser, setSelectedUser] = useState(null)

  useEffect(() => {
    console.log("[AdminDashboard] Subscribing to all portfolios")
    const unsubscribe = onSnapshot(
      collection(db, "portfolios"),
      (snap) => {
        const docs = snap.docs.map((d) => ({ uid: d.id, ...d.data() }))
        setAllPortfolios(docs)
        setLoading(false)
      },
      (err) => {
        console.error("[AdminDashboard] portfolios subscription error:", err)
        setLoading(false)
      }
    )
    return () => unsubscribe()
  }, [])

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "users"),
      (snap) => {
        const profiles = {}
        snap.docs.forEach((d) => {
          profiles[d.id] = d.data()
        })
        setUserProfiles(profiles)
      },
      (err) => console.error("[AdminDashboard] users subscription error:", err)
    )
    return () => unsubscribe()
  }, [])

  const allTransactions = allPortfolios.flatMap((p) =>
    (p.transactions || []).map((tx) => ({
      ...tx,
      uid: p.uid,
      userEmail: userProfiles[p.uid]?.email || "Unknown",
      userName: userProfiles[p.uid]
        ? `${userProfiles[p.uid].firstName || ""} ${userProfiles[p.uid].lastName || ""}`.trim()
        : "Unknown User",
    }))
  )

  const filteredTransactions = allTransactions
    .filter((t) => statusFilter === "All" || t.status === statusFilter)
    .sort((a, b) => b.id - a.id)

  const handleUpdateStatus = async (uid, txId, newStatus) => {
    const portfolio = allPortfolios.find((p) => p.uid === uid)
    if (!portfolio) return

    const tx = portfolio.transactions.find((t) => t.id === txId)
    if (!tx) return

    let newBalance = portfolio.accountBalance || 0
    if (tx.status === "Pending" && newStatus === "Successful") {
      if (tx.type === "Deposit") newBalance += tx.amount
      if (tx.type === "Withdrawal") newBalance = Math.max(0, newBalance - tx.amount)
    }

    const newTransactions = portfolio.transactions.map((t) =>
      t.id === txId ? { ...t, status: newStatus } : t
    )

    try {
      await updateDoc(doc(db, "portfolios", uid), {
        transactions: newTransactions,
        accountBalance: newBalance,
      })
    } catch (err) {
      console.error("[AdminDashboard] Update failed:", err)
    }
  }

  const pendingCount = allTransactions.filter((t) => t.status === "Pending").length
  const userList = Object.entries(userProfiles).map(([uid, data]) => ({ uid, ...data }))

  return (
    <div className="min-h-screen bg-navy p-4 md:p-6 space-y-4">
      <nav className="flex items-center justify-between px-6 py-4 bg-navy-light rounded-2xl flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <div>
            <span className="text-lg font-bold text-white">Admin Console</span>
            <p className="text-white/40 text-xs">{currentUser?.email}</p>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-navy rounded-full p-1">
          {["Transactions", "Users"].map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                view === v ? "bg-gold text-navy" : "text-white/60 hover:text-white"
              }`}
            >
              {v}
            </button>
          ))}
        </div>

        <button
          onClick={logout}
          className="px-4 py-2 rounded-full bg-navy text-white/70 text-sm hover:text-white transition-colors"
        >
          Log Out
        </button>
      </nav>

      <div className="max-w-5xl mx-auto">
        {view === "Transactions" && (
          <>
            <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white">Transaction Review</h1>
                <p className="text-white/50 text-sm mt-1">
                  {pendingCount} transaction{pendingCount !== 1 ? "s" : ""} awaiting review
                </p>
              </div>

              <div className="flex items-center gap-1 bg-navy-light rounded-full p-1">
                {["Pending", "Successful", "Unsuccessful", "All"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      statusFilter === s ? "bg-gold text-navy" : "text-white/60 hover:text-white"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="bg-navy-light rounded-2xl p-10 text-center text-white/40 text-sm">
                Loading transactions...
              </div>
            ) : filteredTransactions.length === 0 ? (
              <div className="bg-navy-light rounded-2xl p-10 text-center text-white/40 text-sm">
                No {statusFilter !== "All" ? statusFilter.toLowerCase() : ""} transactions.
              </div>
            ) : (
              <div className="bg-navy-light rounded-2xl overflow-hidden">
                {filteredTransactions.map((t, i) => (
                  <div
                    key={`${t.uid}-${t.id}`}
                    className={`flex items-center justify-between gap-4 px-6 py-4 flex-wrap ${
                      i !== filteredTransactions.length - 1 ? "border-b border-white/5" : ""
                    }`}
                  >
                    <div className="min-w-[180px]">
                      <p className="text-white font-medium text-sm">{t.userName}</p>
                      <p className="text-white/40 text-xs">{t.userEmail}</p>
                    </div>

                    <div className="flex items-center gap-3 min-w-[160px]">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-base shrink-0 ${
                        t.type === "Deposit" ? "bg-emerald-500/20 text-emerald-400" : "bg-orange-500/20 text-orange-400"
                      }`}>
                        {t.type === "Deposit" ? "↓" : "↑"}
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">{t.type}</p>
                        <p className="text-white/40 text-xs">{t.method}</p>
                      </div>
                    </div>

                    <p className="text-white/50 text-sm min-w-[90px]">{t.date}</p>

                    <p className="font-semibold text-sm text-white min-w-[80px]">
                      ${t.amount?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </p>

                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[t.status]}`}>
                      {t.status}
                    </span>

                    {t.status === "Pending" && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleUpdateStatus(t.uid, t.id, "Successful")}
                          className="px-3 py-1.5 rounded-full bg-emerald-400/20 text-emerald-400 text-xs font-medium hover:bg-emerald-400/30 transition-colors"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleUpdateStatus(t.uid, t.id, "Unsuccessful")}
                          className="px-3 py-1.5 rounded-full bg-red-400/20 text-red-400 text-xs font-medium hover:bg-red-400/30 transition-colors"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {view === "Users" && (
          <>
            <div className="mb-6">
              <h1 className="text-2xl md:text-3xl font-bold text-white">Users</h1>
              <p className="text-white/50 text-sm mt-1">{userList.length} registered users</p>
            </div>

            <div className="bg-navy-light rounded-2xl overflow-hidden">
              {userList.map((u, i) => (
                <button
                  key={u.uid}
                  onClick={() => setSelectedUser(u)}
                  className={`w-full text-left flex items-center justify-between gap-4 px-6 py-4 flex-wrap hover:bg-white/5 transition-colors ${
                    i !== userList.length - 1 ? "border-b border-white/5" : ""
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-[200px]">
                    <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center text-navy font-bold text-xs shrink-0">
                      {u.firstName?.[0]?.toUpperCase() || "U"}
                      {u.lastName?.[0]?.toUpperCase() || ""}
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">
                        {u.firstName} {u.lastName}
                      </p>
                      <p className="text-white/40 text-xs">{u.email}</p>
                    </div>
                  </div>

                  <div className="min-w-[140px]">
                    <p className="text-white/40 text-xs">Signed up from</p>
                    <p className="text-white text-sm">
                      {u.signupLocation ? `${u.signupLocation.city}, ${u.signupLocation.country}` : "Unknown"}
                    </p>
                  </div>

                  <div className="min-w-[140px]">
                    <p className="text-white/40 text-xs">Last login from</p>
                    <p className="text-white text-sm">
                      {u.lastLoginLocation ? `${u.lastLoginLocation.city}, ${u.lastLoginLocation.country}` : "Unknown"}
                    </p>
                  </div>

                  {u.isAdmin && (
                    <span className="px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-medium">
                      Admin
                    </span>
                  )}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* User detail modal */}
      {selectedUser && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedUser(null)}
        >
          <div
            className="bg-navy-light rounded-3xl p-8 max-w-lg w-full max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-gold flex items-center justify-center text-navy font-bold text-xl">
                {selectedUser.firstName?.[0]?.toUpperCase() || "U"}
                {selectedUser.lastName?.[0]?.toUpperCase() || ""}
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">
                  {selectedUser.firstName} {selectedUser.lastName}
                </h2>
                <p className="text-white/50 text-sm">{selectedUser.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <div className="bg-navy rounded-xl p-3">
                <p className="text-white/40 text-xs">Phone</p>
                <p className="text-white text-sm mt-1">{selectedUser.phone || "—"}</p>
              </div>
              <div className="bg-navy rounded-xl p-3">
                <p className="text-white/40 text-xs">Account Type</p>
                <p className="text-white text-sm mt-1">{selectedUser.accountType || "—"}</p>
              </div>
              <div className="bg-navy rounded-xl p-3 col-span-2">
                <p className="text-white/40 text-xs">Address</p>
                <p className="text-white text-sm mt-1">
                  {[selectedUser.address, selectedUser.city, selectedUser.state, selectedUser.country]
                    .filter(Boolean)
                    .join(", ") || "—"}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-white font-semibold text-sm mb-3">Signup Location</p>
              <div className="bg-navy rounded-xl p-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-white/40 text-xs">IP Address</p>
                  <p className="text-white mt-0.5">{selectedUser.signupLocation?.ip || "Unknown"}</p>
                </div>
                <div>
                  <p className="text-white/40 text-xs">City / Region</p>
                  <p className="text-white mt-0.5">
                    {selectedUser.signupLocation?.city || "Unknown"}, {selectedUser.signupLocation?.region || ""}
                  </p>
                </div>
                <div>
                  <p className="text-white/40 text-xs">Country</p>
                  <p className="text-white mt-0.5">{selectedUser.signupLocation?.country || "Unknown"}</p>
                </div>
                <div>
                  <p className="text-white/40 text-xs">Timezone</p>
                  <p className="text-white mt-0.5">{selectedUser.signupLocation?.timezone || "Unknown"}</p>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-white font-semibold text-sm mb-3">
                Last Login {selectedUser.lastLoginAt ? `(${new Date(selectedUser.lastLoginAt).toLocaleString()})` : ""}
              </p>
              <div className="bg-navy rounded-xl p-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-white/40 text-xs">IP Address</p>
                  <p className="text-white mt-0.5">{selectedUser.lastLoginLocation?.ip || "Unknown"}</p>
                </div>
                <div>
                  <p className="text-white/40 text-xs">City / Region</p>
                  <p className="text-white mt-0.5">
                    {selectedUser.lastLoginLocation?.city || "Unknown"}, {selectedUser.lastLoginLocation?.region || ""}
                  </p>
                </div>
                <div>
                  <p className="text-white/40 text-xs">Country</p>
                  <p className="text-white mt-0.5">{selectedUser.lastLoginLocation?.country || "Unknown"}</p>
                </div>
                <div>
                  <p className="text-white/40 text-xs">Timezone</p>
                  <p className="text-white mt-0.5">{selectedUser.lastLoginLocation?.timezone || "Unknown"}</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedUser(null)}
              className="w-full mt-6 px-5 py-3 rounded-full border border-white/20 text-white font-medium hover:bg-white/5 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard