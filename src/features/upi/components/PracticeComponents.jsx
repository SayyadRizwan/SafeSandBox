import { ArrowRight, Search } from 'lucide-react'
import { contacts } from '../../../data/contacts.js'
import { useLanguage } from '../../../context/LanguageContext.jsx'

export function SearchContacts({ value, onChange }) {
  const { t } = useLanguage()
  return <label className="practice-search"><Search size={19}/><span className="sr-only">{t.searchLabel}</span><input value={value} onChange={(e) => onChange(e.target.value)} placeholder={t.searchPlaceholder}/></label>
}

export function ContactRail({ query, onChoose, circles = false }) {
  const { t } = useLanguage()
  const matches = contacts.filter((person) => person.name.toLowerCase().includes(query.trim().toLowerCase()))
  return <div className={`contact-rail ${circles ? 'contact-rail-circles' : ''}`}>
    {matches.map((person) => <button className="practice-contact" key={person.name} onClick={() => onChoose(person)}><span className={`avatar ${person.color}`}>{person.initials}</span><strong>{person.name}</strong>{!circles && <ArrowRight size={16}/>}</button>)}
    {!matches.length && <p className="contact-search-empty">{t.contactSearchEmpty}</p>}
  </div>
}

export function SectionTitle({ eyebrow, title, action, onAction }) {
  return <div className="practice-section-title"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{action && <button onClick={onAction}>{action}<ArrowRight size={15}/></button>}</div>
}
