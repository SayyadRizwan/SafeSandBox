import { ArrowRight, Building2, CircleUserRound, ScanLine, ShieldCheck, Smartphone, WalletCards } from 'lucide-react'
import { useLanguage } from '../../../context/LanguageContext.jsx'
import PracticeWorkspace from '../components/PracticeWorkspace.jsx'
import RecentPracticeList from '../components/RecentPracticeList.jsx'
import { ContactRail, SearchContacts, SectionTitle } from '../components/PracticeComponents.jsx'

function SimpleHome({ search, setSearch, history, startPayment, setScreen, openDemo }) {
  const { t } = useLanguage()
  return <div className="simple-home">
    <div className="simple-welcome"><div><span className="eyebrow">{t.hello}</span><h2>{t.practiceLearner}</h2></div><button className="simple-profile" onClick={() => setScreen('profile')} aria-label={t.profileTab}><CircleUserRound size={24}/></button></div>
    <SearchContacts value={search} onChange={setSearch}/>
    <button className="simple-scan-hero" onClick={() => setScreen('scan')}><span className="simple-scan-icon"><ScanLine size={27}/></span><span><strong>{t.scanPay}</strong><small>{t.sampleQr}</small></span><ArrowRight size={19}/></button>
    <section className="simple-group"><SectionTitle eyebrow={t.sendMoney} title={t.recentContacts}/><ContactRail query={search} onChoose={startPayment} circles/></section>
    <section className="simple-quick-actions"><button onClick={() => startPayment()}><span className="simple-action-icon"><Smartphone size={21}/></span><strong>{t.toMobile}</strong><small>{t.sendMoney}</small></button><button onClick={() => openDemo(t.toBank)}><span className="simple-action-icon"><Building2 size={21}/></span><strong>{t.toBank}</strong><small>{t.demo}</small></button><button onClick={() => setScreen('history')}><span className="simple-action-icon"><WalletCards size={21}/></span><strong>{t.balanceHistory}</strong><small>{t.simulated}</small></button></section>
    <div className="simple-safety"><ShieldCheck size={17}/><span>{t.neverPin}</span></div>
    <RecentPracticeList history={history} onHistory={() => setScreen('history')}/>
  </div>
}

export default function SimplePay(props) {
  return <PracticeWorkspace appId="simple" appName="SimplePay" theme="simple" {...props} renderHome={(screenProps) => <SimpleHome {...screenProps}/>}/>;
}
