import { X, Info } from 'lucide-react'
import { useLanguage } from '../../../context/LanguageContext.jsx'

export default function DemoService({ title, onClose }) {
  const { t } = useLanguage()
  return <div className="demo-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section className="demo-dialog" role="dialog" aria-modal="true" aria-labelledby="demo-title"><button className="demo-close" onClick={onClose} aria-label={t.demoClose}><X size={20}/></button><span className="demo-dialog-icon"><Info size={22}/></span><span className="eyebrow">{t.demo}</span><h2 id="demo-title">{title}</h2><p>{t.demoCopy}</p><div className="demo-disclaimer">{t.demoItems}</div><button className="button demo-close-cta" onClick={onClose}>{t.demoClose}</button></section></div>
}
