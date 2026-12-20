const BALANCE_KEY = 'safesandbox.wallet'
const HISTORY_KEY = 'safesandbox.history'
export const STARTING_BALANCE = 5000

function safeRead(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value === null ? fallback : JSON.parse(value)
  } catch {
    return fallback
  }
}

export function loadPaymentState() {
  const balance = Number(safeRead(BALANCE_KEY, STARTING_BALANCE))
  const rawHistory = safeRead(HISTORY_KEY, [])
  return {
    balance: Number.isFinite(balance) && balance >= 0 ? balance : STARTING_BALANCE,
    history: Array.isArray(rawHistory) ? rawHistory.filter(isValidTransaction) : [],
  }
}

function isValidTransaction(item) {
  return item && typeof item.id === 'string' && typeof item.name === 'string' && Number.isFinite(Number(item.amount)) && Number(item.amount) > 0
}

function persist(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function validatePayment(amount, balance) {
  const value = Number(amount)
  if (!Number.isFinite(value) || value <= 0) return { valid: false, reason: 'invalid' }
  if (Math.round(value * 100) > Math.round(balance * 100)) return { valid: false, reason: 'insufficient' }
  return { valid: true, amount: Math.round(value * 100) / 100 }
}

export function completePayment({ balance, history }, contact, amount, appId) {
  const validation = validatePayment(amount, balance)
  if (!contact) return { ok: false, reason: 'contact' }
  if (!validation.valid) return { ok: false, reason: validation.reason }

  const transaction = {
    id: `practice-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: contact.name,
    initials: contact.initials,
    color: contact.color,
    amount: validation.amount,
    appId,
    createdAt: new Date().toISOString(),
  }
  const next = {
    balance: Math.round((balance - validation.amount) * 100) / 100,
    history: [transaction, ...history].slice(0, 30),
  }
  persist(BALANCE_KEY, next.balance)
  persist(HISTORY_KEY, next.history)
  return { ok: true, transaction, state: next }
}

export function resetPaymentState() {
  const state = { balance: STARTING_BALANCE, history: [] }
  persist(BALANCE_KEY, state.balance)
  persist(HISTORY_KEY, state.history)
  return state
}
