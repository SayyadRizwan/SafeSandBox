import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, CircleCheck, LockKeyhole, UserRound } from 'lucide-react'
import { contacts } from '../../../data/contacts.js'
import { useLanguage } from '../../../context/LanguageContext.jsx'
import { validatePayment } from '../services/paymentService.js'
import SpeakButton from '../../voice/SpeakButton.jsx'

const money = (value) => Number(value).toLocaleString('en-IN', { maximumFractionDigits: 2 })

export default function PaymentFlow({ appId, appName, balance, onBack, onFinish, onPay, initialContact }) {
  const { t } = useLanguage()
  const [step, setStep] = useState(initialContact ? 'amount' : 'contact')
  const [contact, setContact] = useState(initialContact || null)
  const [amount, setAmount] = useState('')
  const [transaction, setTransaction] = useState(null)
  const [error, setError] = useState('')

  function goBack() {
    setError('')
    if (step === 'receipt') return onFinish()
    if (step === 'review') return setStep('amount')
    if (step === 'amount' && !initialContact) return setStep('contact')
    return onBack()
  }

  function continueToReview(event) {
    event.preventDefault()
    const check = validatePayment(amount, balance)
    if (!check.valid) {
      setError(check.reason === 'insufficient' ? t.paymentErrorLow : t.paymentErrorInvalid)
      return
    }
    setAmount(String(check.amount))
    setError('')
    setStep('review')
  }

  function confirmPayment() {
    const result = onPay(contact, amount, appId)
    if (!result.ok) {
      setError(result.reason === 'insufficient' ? t.paymentErrorLow : t.paymentErrorInvalid)
      setStep('amount')
      return
    }
    setTransaction(result.transaction)
    setStep('receipt')
  }

  return <section className={`payment-flow flow-${step}`} aria-live="polite">
    <div className="flow-topbar"><button className="icon-button" onClick={goBack} aria-label={t.back}><ArrowLeft size={21}/></button><div><span className="eyebrow">{appName}</span><strong>{step === 'contact' ? t.chooseContactTitle : step === 'amount' ? t.paymentAmountTitle : step === 'review' ? t.reviewPayment : t.receiptTitle}</strong></div><span className="simulated-chip">{t.simulated}</span></div>
    {step === 'contact' && <div className="flow-body"><div className="flow-intro-icon"><UserRound size={25}/></div><h2>{t.chooseContactTitle}</h2><p>{t.chooseContactCopy}</p><div className="flow-contact-list">{contacts.map((person) => <button key={person.name} className="flow-contact" onClick={() => { setContact(person); setStep('amount') }}><span className={`avatar ${person.color}`}>{person.initials}</span><strong>{person.name}</strong><ArrowRight size={17}/></button>)}</div></div>}
    {step === 'amount' && <form className="flow-body" onSubmit={continueToReview}><div className="flow-recipient"><span className={`avatar ${contact?.color}`}>{contact?.initials}</span><div><small>{t.payingTo}</small><strong>{contact?.name}</strong></div></div><label className="flow-label" htmlFor="practice-amount">{t.paymentAmountTitle}</label><div className="flow-amount-input"><span>₹</span><input id="practice-amount" type="number" min="0.01" step="0.01" max={balance} inputMode="decimal" autoFocus value={amount} onChange={(e) => { setAmount(e.target.value); setError('') }} placeholder="0"/></div><p className="flow-balance">{t.payFrom}: <strong>₹{money(balance)}</strong></p>{error && <p className="inline-error" role="alert">{error}</p>}<div className="amount-suggestions">{[100, 250, 500, 1000].map((value) => <button type="button" key={value} onClick={() => { setAmount(String(value)); setError('') }} disabled={value > balance}>₹{value}</button>)}</div><button className="button flow-primary" type="submit">{t.reviewPayment}<ArrowRight size={18}/></button></form>}
    {step === 'review' && <div className="flow-body"><div className="review-mark"><LockKeyhole size={24}/></div><h2>{t.reviewPayment}</h2><p>{t.reviewCopy}</p><div className="review-summary"><div><span>{t.payingTo}</span><strong>{contact?.name}</strong></div><div><span>{t.reviewAmount}</span><strong>₹{money(amount)}</strong></div><div><span>{t.payFrom}</span><strong>₹{money(balance)}</strong></div></div>{error && <p className="inline-error" role="alert">{error}</p>}<div className="flow-warning-wrap"><p className="flow-warning"><LockKeyhole size={16}/>{t.neverPin}</p><SpeakButton text={t.neverPin} compact/></div><button className="button flow-primary" onClick={confirmPayment}>{t.confirmPayment}<ArrowRight size={18}/></button></div>}
    {step === 'receipt' && transaction && <div className="flow-body receipt-screen"><span className="receipt-success-icon"><CircleCheck size={33}/></span><span className="simulated-chip">{t.simulated}</span><h2>{t.receiptTitle}</h2><p>{t.receiptCopy}</p><div className="receipt-amount">₹{money(transaction.amount)}</div><div className="review-summary"><div><span>{t.payingTo}</span><strong>{transaction.name}</strong></div><div><span>{t.reference}</span><strong className="reference-code">{transaction.id.slice(-8).toUpperCase()}</strong></div><div><span>{t.balanceAfter}</span><strong>₹{money(balance)}</strong></div></div><p className="receipt-app-name">{t.transactionOn}: {appName}</p><button className="button flow-primary" onClick={onFinish}><Check size={18}/>{t.returnHome}</button><button className="flow-text-button" onClick={() => { setAmount(''); setTransaction(null); setStep('contact'); setContact(null) }}>{t.tryAnother}</button></div>}
  </section>
}

