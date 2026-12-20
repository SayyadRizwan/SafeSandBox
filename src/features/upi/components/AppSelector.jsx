import { ArrowRight, ContactRound, CreditCard, ScanLine, ShieldCheck, WalletCards } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../../context/LanguageContext.jsx'

const apps = [
  { id: 'purple', name: 'PurplePay', description: 'appPurpleDescription', pattern: 'appPatternPurple', theme: 'purple', icon: ContactRound },
  { id: 'simple', name: 'SimplePay', description: 'appSimpleDescription', pattern: 'appPatternSimple', theme: 'simple', icon: ScanLine },
  { id: 'wallet', name: 'WalletPay', description: 'appWalletDescription', pattern: 'appPatternWallet', theme: 'wallet', icon: WalletCards },
]

function Preview({ app }) {
  return <div className={`app-preview preview-${app.theme}`} aria-hidden="true">
    <div className="preview-head"><i/><i/><i/></div>
    <div className="preview-search"/>
    <div className="preview-actions"><span><ScanLine/></span><span><ContactRound/></span><span><CreditCard/></span></div>
    <div className="preview-people"><i/><i/><i/><i/></div>
    <div className="preview-lines"><i/><i/><i/></div>
  </div>
}

export default function AppSelector() {
  const { t } = useLanguage()
  return <main className="page-shell app-select-page">
    <div className="page-heading"><span className="eyebrow">{t.practice}</span><h1>{t.choosePracticeApp}</h1><p>{t.choosePracticeIntro}</p></div>
    <div className="app-select-grid">{apps.map((app) => {
      const Icon = app.icon
      return <article className={`app-select-card theme-${app.theme}`} key={app.id}>
        <div className="app-select-top"><span className="app-select-icon"><Icon size={23}/></span><span className="app-inspired">{t.brandNote}</span></div>
        <Preview app={app}/>
        <div className="app-select-copy"><span className="eyebrow">{t[app.pattern]}</span><h2>{app.name}</h2><p>{t[app.description]}</p></div>
        <Link className="button app-start-button" to={`/pay/${app.id}`}>{t.startPractising}<ArrowRight size={17}/></Link>
      </article>
    })}</div>
    <div className="shared-wallet-note"><span><ShieldCheck size={21}/></span><div><strong>{t.safeBanner}</strong><p>{t.appsIntro}</p></div></div>
  </main>
}
