import { ArrowDownUp, Bell, Building2, CircleUserRound, CreditCard, History, ScanLine, ShieldCheck, Smartphone, WalletCards, Zap } from 'lucide-react'
import { useLanguage } from '../../../context/LanguageContext.jsx'
import PracticeWorkspace from '../components/PracticeWorkspace.jsx'
import RecentPracticeList from '../components/RecentPracticeList.jsx'
import { ContactRail, SearchContacts, SectionTitle } from '../components/PracticeComponents.jsx'

function PurpleHome({ search, setSearch, balance, history, startPayment, setScreen, openDemo }) {
  const { t } = useLanguage()
  const actions = [
    { key: 'scanPay', icon: ScanLine, action: () => setScreen('scan') },
    { key: 'toMobile', icon: Smartphone, action: () => startPayment() },
    { key: 'toBank', icon: Building2, action: () => openDemo(t.toBank) },
    { key: 'balanceHistory', icon: History, action: () => setScreen('history') },
  ]
  const services = [
    { key: 'mobileRecharge', icon: Smartphone }, { key: 'electricity', icon: Zap },
    { key: 'water', icon: ArrowDownUp }, { key: 'broadband', icon: CreditCard },
  ]
  return <div className="purple-home">
    <div className="purple-home-heading"><div className="purple-greeting"><span className="purple-profile"><CircleUserRound size={23}/></span><div><small>{t.hello}</small><strong>{t.practiceLearner}</strong></div></div><button className="purple-notification" aria-label={t.activity} onClick={() => setScreen('history')}><Bell size={19}/><i/></button></div>
    <SearchContacts value={search} onChange={setSearch}/>
    <div className="purple-shortcuts">{actions.map(({ key, icon: Icon, action }) => <button key={key} onClick={action}><span><Icon size={23}/></span><strong>{t[key]}</strong></button>)}</div>
    <section className="purple-group"><SectionTitle eyebrow={t.transferSection} title={t.sendMoney}/><div className="purple-section-card"><ContactRail query={search} onChoose={startPayment}/></div></section>
    <section className="purple-group"><SectionTitle eyebrow={t.serviceSection} title={t.rechargeBills} action={t.demo} onAction={() => openDemo(t.demoTitle)}/><div className="purple-service-grid">{services.map(({ key, icon: Icon }) => <button key={key} onClick={() => openDemo(t[key])}><span><Icon size={20}/></span><strong>{t[key]}</strong><small>{t.demo}</small></button>)}</div></section>
    <div className="purple-balance-hint"><span><WalletCards size={19}/></span><div><small>{t.walletBalance}</small><strong>₹{balance.toLocaleString('en-IN')}</strong></div><span className="purple-shared-tag"><ShieldCheck size={14}/>{t.simulated}</span></div>
    <RecentPracticeList history={history} onHistory={() => setScreen('history')}/>
  </div>
}

export default function PurplePay(props) {
  return <PracticeWorkspace appId="purple" appName="PurplePay" theme="purple" {...props} renderHome={(screenProps) => <PurpleHome {...screenProps}/>}/>;
}
