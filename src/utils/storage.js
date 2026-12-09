import { jsx } from "react/jsx-runtime"

const KEY = 'transactions'

export function loadTransactions() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? []
  } catch {
    return []
  }
}

export function addTransaction(t) {
  const all = loadTransactions()
  const updated = [t, ...all]
  localStorage.setItem(KEY, JSON.stringify(updated))
}

