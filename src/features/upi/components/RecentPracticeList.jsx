import { ArrowRight, Clock3, ReceiptText } from 'lucide-react'
import { useLanguage } from '../../../context/LanguageContext.jsx'
import { SectionTitle } from './PracticeComponents.jsx'

export default function RecentPracticeList({ history, onHistory }) {
  const { t } = useLanguage()
  return <section className="recent-practice-section"><SectionTitle eyebrow={t.activity} title={t.historyTitle} action={t.historyTab} onAction={onHistory}/>{history.length ? <div className="recent-practice-list">{history.slice(0, 3).map((item) => <article key={item.id} className="recent-practice-row"><span className={`avatar ${item.color || 'mint'}`}>{item.initials || item.name.slice(0, 2).toUpperCase()}</span><span className="recent-practice-person"><strong>{item.name}</strong><small><Clock3 size={12}/>{new Date(item.createdAt || Date.now()).toLocaleDateString()}</small></span><span className="recent-practice-amount">− ₹{Number(item.amount).toLocaleString('en-IN')}</span></article>)}</div> : <div className="recent-empty"><ReceiptText size={20}/><span>{t.noTransactions}</span></div>}<button className="recent-history-link" onClick={onHistory}>{t.historyTitle}<ArrowRight size={15}/></button></section>
}
