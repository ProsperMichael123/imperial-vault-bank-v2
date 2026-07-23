import { createContext, useContext, useState, useEffect, useRef } from 'react'
import { doc, onSnapshot, setDoc, updateDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { useAuth } from './AuthContext'

const PortfolioContext = createContext(null)

export function PortfolioProvider({ children }) {
  const { currentUser } = useAuth()
  const [accountBalance, setAccountBalanceState] = useState(0)
  const [holdings, setHoldingsState] = useState([])
  const [transactions, setTransactionsState] = useState([])
  const [loading, setLoading] = useState(true)
  const isFirstLoad = useRef(true)

  // Subscribe to this user's portfolio doc in real time
  useEffect(() => {
    if (!currentUser) {
      console.log("[Portfolio] No user, resetting local state")
      setAccountBalanceState(0)
      setHoldingsState([])
      setTransactionsState([])
      setLoading(false)
      return
    }

    console.log("[Portfolio] Subscribing to portfolios/", currentUser.uid)
    const ref = doc(db, "portfolios", currentUser.uid)

    const unsubscribe = onSnapshot(
      ref,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data()
          console.log("[Portfolio] Snapshot received:", data)
          setAccountBalanceState(data.accountBalance ?? 0)
          setHoldingsState(data.holdings ?? [])
          setTransactionsState(data.transactions ?? [])
        } else {
          console.warn("[Portfolio] No portfolio doc found for this user")
        }
        setLoading(false)
        isFirstLoad.current = false
      },
      (err) => {
        console.error("[Portfolio] onSnapshot error:", err)
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [currentUser])
  // Growth is based on REAL ELAPSED TIME since each holding's lastGrowthUpdate
  // timestamp, not on how many client-side ticks have fired. This means:
  // - Growth continues correctly whether you were logged out for 5 minutes or 5 hours
  // - On login, the first tick immediately "catches up" all missed growth at once
  // - Daily rate = 0.3% of the holding's own annual returnRate (≈ returnRate / 365)
  const DAILY_RATE_FACTOR = 0.006 // 0.6% (2x pace — realized annual return runs ~2.3-2.6x the stated rate due to compounding)
  const MS_PER_DAY = 24 * 60 * 60 * 1000
  const TICK_MS = 15000 // check every 15 seconds for smooth UI updates

  const holdingsRef = useRef(holdings)
  useEffect(() => {
    holdingsRef.current = holdings
  }, [holdings])

  useEffect(() => {
    if (!currentUser) return

    const applyGrowth = async () => {
      const current = holdingsRef.current
      if (!current || current.length === 0) return

      const now = Date.now()

      const updated = current.map((h) => {
        const lastUpdate = h.lastGrowthUpdate || now
        const elapsedMs = Math.max(0, now - lastUpdate)
        const elapsedDays = elapsedMs / MS_PER_DAY

        // Daily growth fraction = 0.3% of the annual rate, compounded over elapsed days
        const dailyGrowthFraction = h.returnRate * DAILY_RATE_FACTOR
        const growthFactor = Math.pow(1 + dailyGrowthFraction, elapsedDays)
        const newCurrent = Math.max(0, h.current * growthFactor)
        const newHistory = [...h.history.slice(-19), { v: newCurrent }]

        return { ...h, current: newCurrent, history: newHistory, lastGrowthUpdate: now }
      })

      try {
        await updateDoc(doc(db, "portfolios", currentUser.uid), { holdings: updated })
        console.log("[Portfolio] Growth applied based on real elapsed time")
      } catch (err) {
        console.error("[Portfolio] Growth update failed:", err)
      }
    }

    // Apply immediately on login/mount to catch up any missed time,
    // then continue on a regular interval while the app stays open.
    applyGrowth()
    const interval = setInterval(applyGrowth, TICK_MS)

    return () => clearInterval(interval)
  }, [currentUser])
  
  const invest = async (option, amount) => {
    if (!currentUser) return false
    if (amount <= 0 || amount > accountBalance) return false

    const existing = holdings.find((h) => h.id === option.id)
    let newHoldings

    if (existing) {
      newHoldings = holdings.map((h) =>
        h.id === option.id
          ? { ...h, invested: h.invested + amount, current: h.current + amount }
          : h
      )
    } else {
      newHoldings = [
        ...holdings,
        {
          id: option.id,
          name: option.name,
          icon: option.icon,
          color: option.color,
          returnRate: option.returnRate,
          riskScore: option.riskScore,
          invested: amount,
          current: amount,
          history: [{ v: amount }],
          lastGrowthUpdate: Date.now(),
        },
      ]
    }

    const newBalance = accountBalance - amount

    try {
      await updateDoc(doc(db, "portfolios", currentUser.uid), {
        accountBalance: newBalance,
        holdings: newHoldings,
      })
      console.log("[Portfolio] Invest successful:", option.name, amount)
      return true
    } catch (err) {
      console.error("[Portfolio] Invest failed:", err)
      return false
    }
  }

  const withdraw = async (holdingId, amount) => {
    if (!currentUser) return

    const newHoldings = holdings
      .map((h) => (h.id === holdingId ? { ...h, current: Math.max(0, h.current - amount) } : h))
      .filter((h) => h.current > 1)

    const newBalance = accountBalance + amount

    try {
      await updateDoc(doc(db, "portfolios", currentUser.uid), {
        accountBalance: newBalance,
        holdings: newHoldings,
      })
      console.log("[Portfolio] Uninvest successful:", holdingId, amount)
    } catch (err) {
      console.error("[Portfolio] Uninvest failed:", err)
    }
  }

  const addTransaction = async (tx) => {
    if (!currentUser) return null

    const newTx = {
      id: Date.now(),
      status: "Pending",
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      ...tx,
    }

    const newTransactions = [newTx, ...transactions]

    try {
      await updateDoc(doc(db, "portfolios", currentUser.uid), { transactions: newTransactions })
      console.log("[Portfolio] Transaction added:", newTx)
      return newTx.id
    } catch (err) {
      console.error("[Portfolio] addTransaction failed:", err)
      return null
    }
  }

  const updateTransactionStatus = async (id, status) => {
    if (!currentUser) return

    const tx = transactions.find((t) => t.id === id)
    if (!tx) return

    let newBalance = accountBalance
    if (tx.status === "Pending" && status === "Successful") {
      if (tx.type === "Deposit") newBalance = accountBalance + tx.amount
      if (tx.type === "Withdrawal") newBalance = Math.max(0, accountBalance - tx.amount)
    }

    const newTransactions = transactions.map((t) => (t.id === id ? { ...t, status } : t))

    try {
      await updateDoc(doc(db, "portfolios", currentUser.uid), {
        transactions: newTransactions,
        accountBalance: newBalance,
      })
      console.log("[Portfolio] Transaction status updated:", id, status)
    } catch (err) {
      console.error("[Portfolio] updateTransactionStatus failed:", err)
    }
  }

  return (
    <PortfolioContext.Provider
      value={{
        accountBalance,
        holdings,
        transactions,
        loading,
        invest,
        withdraw,
        addTransaction,
        updateTransactionStatus,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  return useContext(PortfolioContext)
}