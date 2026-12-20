import { useState } from 'react'
import { ArrowLeft, History, House, ScanLine, ShieldCheck, UserRound, WalletCards } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../../context/LanguageContext.jsx'
import PaymentFlow from './PaymentFlow.jsx'
import ScanDemo from './ScanDemo.jsx'
import DemoService from './DemoService.jsx'
import TransactionHistory from './TransactionHistory.jsx'

const money = (value) => Number(value).toLocaleString('en-IN', { maximumFractionDigits: 2 })
const tabs = [
  { key: 'home', icon: House, label: 'homeTab' },
  { key: 'history', icon: History, label: 'historyTab' },
  { key: 'scan', icon: ScanLine, label: 'scanPay' },
  { key: 'profile', icon: UserRound, label: 'profileTab' },
]

export default function PracticeWorkspace({ appId, appName, theme, balance, history, pay, onReset, renderHome }) {
  const { t } = useLanguage()
  const [screen, setScreen] = useState('home')
  const [flow, setFlow] = useState(null)
  const [demo, setDemo] = useState('')
  const [search, setSearch] = useState('')
  const startPayment = (contact = null) => { setDemo(''); setFlow({ contact }); setScreen('home') }
  const openDemo = (title) => setDemo(title)
  const backToHome = () => { setFlow(null); setScreen('home') }
  const reset = () => { if (window.confirm(t.resetConfirm)) onReset() }

  return <main className={`practice-app theme-${theme}`}>
    <div className="practice-device">
      <header className="practice-topbar"><Link className="practice-back" to="/pay" aria-label={t.appSwitcher}><ArrowLeft size={19}/></Link><span className="practice-brand-mark"><ShieldCheck size={19}/></span><div className="practice-brand-name"><strong>{appName}</strong><small>{t.simulated}</small></div><div className="practice-top-balance"><small>{t.walletBalance}</small><strong>₹{money(balance)}</strong></div></header>
      <div className="practice-viewport">
        {flow ? <PaymentFlow key={`${appId}-${flow.contact?.name || 'new'}`} appId={appId} appName={appName} balance={balance} onBack={backToHome} onFinish={backToHome} onPay={pay} initialContact={flow.contact}/> : screen === 'scan' ? <ScanDemo onBack={backToHome} onChoose={startPayment}/> : screen === 'history' ? <TransactionHistory history={history}/> : screen === 'profile' ? <ProfileScreen appName={appName} balance={balance} onReset={reset}/> : renderHome({ appId, appName, balance, history, search, setSearch, startPayment, setScreen, openDemo })}
      </div>
      {!flow && <nav className="practice-bottom-nav" aria-label={t.paymentAppNames}>{tabs.map(({ key, icon: Icon, label }) => <button key={key} className={screen === key ? 'selected' : ''} onClick={() => setScreen(key)}><Icon size={19}/><span>{t[label]}</span></button>)}</nav>}
      <div className="practice-fineprint"><ShieldCheck size={14}/>{t.safeBanner}</div>
    </div>
    {demo && <DemoService title={demo} onClose={() => setDemo('')}/>}
  </main>
}

function ProfileScreen({ appName, balance, onReset }) {
  const { t } = useLanguage()
  return <section className="practice-profile"><span className="profile-avatar"><UserRound size={30}/></span><span className="eyebrow">{t.profileTab}</span><h2>{t.profileTitle}</h2><p>{t.profileCopy}</p><article className="profile-summary"><div><span>{t.profileName}</span><strong>{t.practiceLearner}</strong></div><div><span>{t.walletBalance}</span><strong>₹{money(balance)}</strong></div><div><span>{t.paymentAppNames}</span><strong>{appName}</strong></div></article><div className="profile-safety"><ShieldCheck size={19}/><div><strong>{t.notConnected}</strong><p>{t.neverPin}</p></div></div><button className="profile-reset" onClick={onReset}><WalletCards size={17}/>{t.resetWallet}</button></section>
}
