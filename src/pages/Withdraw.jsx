import { useState } from 'react'
import DashboardNavbar from '../components/dashboard/DashboardNavbar'
import { usePortfolio } from '../context/PortfolioContext'

const cryptoOptions = [
  { id: "BTC", label: "Bitcoin (BTC)" },
  { id: "ETH", label: "Ethereum (ETH)" },
  { id: "USDT", label: "Tether (USDT)" },
]

function Withdraw() {
  const { accountBalance, addTransaction } = usePortfolio()
  const [method, setMethod] = useState("crypto")
  const [crypto, setCrypto] = useState("BTC")
  const [walletAddress, setWalletAddress] = useState("")
  const [bankName, setBankName] = useState("")
  const [accountNumber, setAccountNumber] = useState("")
  const [accountName, setAccountName] = useState("")
  const [amount, setAmount] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const num = parseFloat(amount)

    if (isNaN(num) || num <= 0) {
      setError("Enter a valid amount.")
      return
    }
    if (num > accountBalance) {
      setError("Amount exceeds your available balance.")
      return
    }
    if (method === "crypto" && !walletAddress.trim()) {
      setError("Enter a destination wallet address.")
      return
    }
    if (method === "bank" && (!bankName.trim() || !accountNumber.trim() || !accountName.trim())) {
      setError("Fill in all bank details.")
      return
    }

   await addTransaction({
      type: "Withdrawal",
      method: method === "crypto" ? `${crypto}` : "Bank Transfer",
      amount: num,
    })

    setError("")
    setSuccess(true)
    // In a real app this would create a pending transaction, not deduct instantly.
    // For this demo, we simulate the request being submitted successfully.
  }

  const inputClass = "w-full px-4 py-3 rounded-xl bg-navy border border-white/10 text-white outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
  const labelClass = "block text-sm font-medium text-white/60 mb-1.5"

  if (success) {
    return (
      <div className="min-h-screen bg-navy p-4 md:p-6 space-y-4">
        <DashboardNavbar />
        <div className="max-w-md mx-auto mt-16 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-400/20 flex items-center justify-center text-3xl mx-auto">
            ✓
          </div>
          <h1 className="text-2xl font-bold text-white mt-6">Withdrawal Requested</h1>
          <p className="text-white/50 text-sm mt-2">
            Your request to withdraw ${parseFloat(amount).toLocaleString()} via{" "}
            {method === "crypto" ? crypto : "bank transfer"} has been submitted and is now pending review.
          </p>
          <a
            href="/dashboard/activity"
            className="inline-block mt-6 px-6 py-3 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-colors"
          >
            View Activity
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-navy p-4 md:p-6 space-y-4">
      <DashboardNavbar />

      <div className="max-w-xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">Withdraw Funds</h1>
        <p className="text-white/50 text-sm mb-8">Cash out from your available account balance</p>

        <div className="bg-navy-light rounded-2xl p-6 md:p-8">
          <div className="bg-navy rounded-xl p-4 mb-6 flex items-center justify-between">
            <span className="text-white/50 text-sm">Available Balance</span>
            <span className="text-gold font-bold text-lg">
              ${accountBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
          </div>

          {/* Method tabs */}
          <div className="flex items-center gap-1 bg-navy rounded-full p-1 mb-6 w-fit">
            <button
              onClick={() => setMethod("crypto")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                method === "crypto" ? "bg-gold text-navy" : "text-white/60 hover:text-white"
              }`}
            >
              Crypto
            </button>
            <button
              onClick={() => setMethod("bank")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                method === "bank" ? "bg-gold text-navy" : "text-white/60 hover:text-white"
              }`}
            >
              Bank Transfer
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {method === "crypto" ? (
              <>
                <div>
                  <label className={labelClass}>Cryptocurrency</label>
                  <select className={inputClass} value={crypto} onChange={(e) => setCrypto(e.target.value)}>
                    {cryptoOptions.map((c) => (
                      <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Destination Wallet Address</label>
                  <input
                    className={inputClass}
                    placeholder="Enter your wallet address"
                    value={walletAddress}
                    onChange={(e) => setWalletAddress(e.target.value)}
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className={labelClass}>Bank Name</label>
                  <input className={inputClass} placeholder="e.g. Chase Bank" value={bankName} onChange={(e) => setBankName(e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>Account Number</label>
                  <input className={inputClass} placeholder="Account number" value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>Account Holder Name</label>
                  <input className={inputClass} placeholder="Full name on account" value={accountName} onChange={(e) => setAccountName(e.target.value)} />
                </div>
              </>
            )}

            <div>
              <label className={labelClass}>Amount to Withdraw</label>
              <input
                type="number"
                className={inputClass}
                placeholder="$0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
              {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
            </div>

            <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-4 text-sm text-orange-200/90">
              Withdrawals are reviewed before processing and typically appear as{" "}
              <strong>Pending</strong> in your Activity tab until confirmed.
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3.5 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-colors"
            >
              Request Withdrawal
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Withdraw