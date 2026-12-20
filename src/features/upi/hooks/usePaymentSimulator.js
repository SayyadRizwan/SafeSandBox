import { useState } from 'react'
import { completePayment, loadPaymentState, resetPaymentState } from '../services/paymentService.js'

export function usePaymentSimulator() {
  const [state, setState] = useState(loadPaymentState)
  const pay = (contact, amount, appId) => {
    const result = completePayment(state, contact, amount, appId)
    if (result.ok) setState(result.state)
    return result
  }
  const reset = () => setState(resetPaymentState())
  return { ...state, pay, reset }
}
