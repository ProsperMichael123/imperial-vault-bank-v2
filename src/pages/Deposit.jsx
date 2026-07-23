import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import DashboardNavbar from '../components/dashboard/DashboardNavbar'
import { usePortfolio } from '../context/PortfolioContext'

const coins = [
  {
    id: "BTC",
    name: "Bitcoin",
    icon: "₿",
    color: "bg-orange-500",
    networks: [
      { id: "BTC", label: "Bitcoin Network", address: "bc1qdemo0x7f3k9m2p8q4r6s1t5u9v3w7x2y6z8a4b" },
    ],
  },
  {
    id: "ETH",
    name: "Ethereum",
    icon: "Ξ",
    color: "bg-indigo-500",
    networks: [
      { id: "ERC20", label: "Ethereum (ERC20)", address: "0xDeMo1234abcd5678efgh9012ijkl3456mnop7890" },
    ],
  },
  {
    id: "USDT",
    name: "Tether",
    icon: "₮",
    color: "bg-emerald-500",
    networks: [
      { id: "ERC20", label: "Ethereum (ERC20)", address: "0xDeMoUsdt1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p" },
      { id: "TRC20", label: "Tron (TRC20)", address: "TDemoUsdtTrx9x8y7z6w5v4u3t2s1r0q9p8o7n6m5" },
      { id: "BEP20", label: "BNB Smart Chain (BEP20)", address: "0xDeMoUsdtBep6f5e4d3c2b1a0z9y8x7w6v5u4t3s2" },
    ],
  },
]

function Deposit() {
  const { addTransaction } = usePortfolio()
  const [selectedCoin, setSelectedCoin] = useState(coins[0])
  const [selectedNetwork, setSelectedNetwork] = useState(coins[0].networks[0])
  const [copied, setCopied] = useState(false)
  const [amount, setAmount] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleCoinSelect = (coin) => {
    setSelectedCoin(coin)
    setSelectedNetwork(coin.networks[0])
    setCopied(false)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedNetwork.address)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleConfirmDeposit = async () => {
    const num = parseFloat(amount)
    if (isNaN(num) || num <= 0) return

    await addTransaction({
      type: "Deposit",
      method: `${selectedCoin.id}${selectedCoin.networks.length > 1 ? ` (${selectedNetwork.id})` : ""}`,
      amount: num,
    })
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-navy p-4 md:p-6 space-y-4">
      <DashboardNavbar />

      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">Deposit Funds</h1>
        <p className="text-white/50 text-sm mb-8">Fund your account using crypto</p>

        <div className="bg-navy-light rounded-2xl p-6 md:p-8">
          {/* Coin selector */}
          <p className="text-white/60 text-sm font-medium mb-3">Select Cryptocurrency</p>
          <div className="grid grid-cols-3 gap-3 mb-8">
            {coins.map((coin) => (
              <button
                key={coin.id}
                onClick={() => handleCoinSelect(coin)}
                className={`flex flex-col items-center gap-2 py-4 rounded-2xl border transition-all ${
                  selectedCoin.id === coin.id
                    ? "border-gold bg-gold/10"
                    : "border-white/10 hover:border-white/25"
                }`}
              >
                <div className={`w-10 h-10 rounded-full ${coin.color} flex items-center justify-center text-white font-bold text-lg`}>
                  {coin.icon}
                </div>
                <span className="text-white text-sm font-medium">{coin.id}</span>
              </button>
            ))}
          </div>

          {/* Network selector (only shows if multiple networks) */}
          {selectedCoin.networks.length > 1 && (
            <>
              <p className="text-white/60 text-sm font-medium mb-3">Select Network</p>
              <div className="flex flex-wrap gap-2 mb-8">
                {selectedCoin.networks.map((net) => (
                  <button
                    key={net.id}
                    onClick={() => { setSelectedNetwork(net); setCopied(false) }}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedNetwork.id === net.id
                        ? "bg-gold text-navy"
                        : "bg-navy text-white/60 hover:text-white"
                    }`}
                  >
                    {net.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Warning banner */}
          <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-4 mb-8 flex gap-3">
            <span className="text-orange-400 text-lg">⚠</span>
            <p className="text-orange-200/90 text-sm">
              Only send <strong>{selectedCoin.name}</strong> to this address using the{" "}
              <strong>{selectedNetwork.label}</strong> network. Sending any other asset
              or using the wrong network may result in permanent loss of funds.
            </p>
          </div>

          {/* QR + Address */}
          <div className="flex flex-col items-center">
            <div className="bg-white p-4 rounded-2xl">
              <QRCodeSVG value={selectedNetwork.address} size={180} />
            </div>

            <div className="mt-6 w-full">
              <p className="text-white/50 text-xs mb-2 text-center">Your {selectedCoin.name} Deposit Address</p>
              <div className="flex items-center gap-2 bg-navy rounded-xl p-3">
                <span className="text-white text-sm font-mono flex-1 truncate">
                  {selectedNetwork.address}
                </span>
                <button
                  onClick={handleCopy}
                  className="px-4 py-2 rounded-lg bg-gold text-navy text-sm font-semibold hover:bg-gold-light transition-colors shrink-0"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>

            <p className="text-white/30 text-xs mt-6 text-center max-w-sm">
              This is a demo address for practice purposes only. Do not send real funds.
              Deposits are usually credited after network confirmation.
            </p>

            {!submitted ? (
              <div className="w-full mt-6 pt-6 border-t border-white/10">
                <label className="block text-sm font-medium text-white/60 mb-1.5">
                  Amount Sent (USD equivalent)
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="$0.00"
                  className="w-full px-4 py-3 rounded-xl bg-navy border border-white/10 text-white outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
                />
                <button
                  onClick={handleConfirmDeposit}
                  className="w-full mt-4 px-6 py-3.5 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-colors"
                >
                  I've Made This Deposit
                </button>
              </div>
            ) : (
              <div className="w-full mt-6 pt-6 border-t border-white/10 text-center">
                <div className="bg-emerald-400/10 border border-emerald-400/30 rounded-xl p-4">
                  <p className="text-emerald-400 font-semibold">✓ Deposit request submitted</p>
                  <p className="text-white/50 text-sm mt-1">
                    It will appear as Pending in your Activity tab until confirmed.
                  </p>
                </div>
                <a
                  href="/dashboard/activity"
                  className="inline-block mt-4 text-gold text-sm font-medium hover:text-gold-light transition-colors"
                >
                  View Activity →
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Deposit