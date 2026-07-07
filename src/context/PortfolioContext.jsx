import { createContext, useContext, useState, useEffect } from 'react'

const PortfolioContext = createContext(null)

const STORAGE_KEY = "imperial-vault-portfolio"

const defaultState = {
  accountBalance: 4250.75,
  holdings: [],
  transactions: [],
}

export function PortfolioProvider({ children }) {
  const [accountBalance, setAccountBalance] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved).accountBalance : defaultState.accountBalance
  })

  const [holdings, setHoldings] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved).holdings : defaultState.holdings
  })

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved && JSON.parse(saved).transactions ? JSON.parse(saved).transactions : defaultState.transactions
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ accountBalance, holdings, transactions }))
  }, [accountBalance, holdings, transactions])

  // Simulate automatic growth based on each holding's return rate.
  useEffect(() => {
    const interval = setInterval(() => {
      setHoldings((prev) =>
        prev.map((h) => {
          const dailyRate = h.returnRate / 365
          const tickRate = dailyRate * 0.15
          const wobble = (Math.random() - 0.45) * Math.abs(tickRate) * 2
          const growthFactor = 1 + tickRate + wobble
          const newCurrent = Math.max(0, h.current * growthFactor)
          const newHistory = [...h.history.slice(-19), { v: newCurrent }]
          return { ...h, current: newCurrent, history: newHistory }
        })
      )
    }, 8000)

    return () => clearInterval(interval)
  }, [])

  const invest = (option, amount) => {
    if (amount <= 0 || amount > accountBalance) return false

    setAccountBalance((prev) => prev - amount)

    setHoldings((prev) => {
      const existing = prev.find((h) => h.id === option.id)
      if (existing) {
        return prev.map((h) =>
          h.id === option.id
            ? { ...h, invested: h.invested + amount, current: h.current + amount }
            : h
        )
      }
      return [
        ...prev,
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
        },
      ]
    })

    return true
  }

  const withdraw = (holdingId, amount) => {
    setHoldings((prev) =>
      prev
        .map((h) => (h.id === holdingId ? { ...h, current: Math.max(0, h.current - amount) } : h))
        .filter((h) => h.current > 1)
    )
    setAccountBalance((prev) => prev + amount)
  }

  // Records a new deposit or withdrawal request as Pending.
  const addTransaction = (tx) => {
    const newTx = {
      id: Date.now(),
      status: "Pending",
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      ...tx,
    }
    setTransactions((prev) => [newTx, ...prev])
    return newTx.id
  }

  // Manually flip a transaction's status. On confirming a Deposit as Successful,
  // credit the account. On confirming a Withdrawal as Successful, debit it.
  const updateTransactionStatus = (id, status) => {
    setTransactions((prev) =>
      prev.map((tx) => {
        if (tx.id !== id) return tx
        if (tx.status === "Pending" && status === "Successful") {
          if (tx.type === "Deposit") {
            setAccountBalance((bal) => bal + tx.amount)
          } else if (tx.type === "Withdrawal") {
            setAccountBalance((bal) => Math.max(0, bal - tx.amount))
          }
        }
        return { ...tx, status }
      })
    )
  }

  return (
    <PortfolioContext.Provider
      value={{ accountBalance, holdings, transactions, invest, withdraw, addTransaction, updateTransactionStatus }}
    >
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  return useContext(PortfolioContext)
}