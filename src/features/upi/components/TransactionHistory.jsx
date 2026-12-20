import { ArrowDownLeft, Clock3, History } from 'lucide-react'
import { useLanguage } from '../../../context/LanguageContext.jsx'

const formatMoney = (amount) => Number(amount).toLocaleString('en-IN', { maximumFractionDigits: 2 })
const appNames = { purple: 'PurplePay', simple: 'SimplePay', wallet: 'WalletPay' }

export default function TransactionHistory({ history }) {
  const { t } = useLanguage()
  return <section className="practice-history-page">
    <div className="practice-page-heading"><span className="eyebrow">{t.activity}</span><h2>{t.historyTitle}</h2><p>{t.safeBanner}</p></div>
    {history.length === 0 ? <div className="empty-transactions"><History size={35}/><strong>{t.noTransactions}</strong><span>{t.historyEmpty}</span></div> : <div className="practice-transactions">{history.map((item) => <article className="practice-transaction" key={item.id}><span className={`avatar ${item.color || 'mint'}`}>{item.initials || item.name.slice(0, 2).toUpperCase()}</span><div className="practice-transaction-info"><strong>{item.name}</strong><small><Clock3 size={13}/>{new Date(item.createdAt || Date.now()).toLocaleString()}</small><span className="transaction-app">{t.transactionOn}: {appNames[item.appId] || 'SafeSandbox'}</span></div><div className="practice-transaction-value"><strong>− ₹{formatMoney(item.amount)}</strong><span>{t.simulated}</span></div></article>)}</div>}
  </section>
}
