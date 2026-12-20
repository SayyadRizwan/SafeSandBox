import { ArrowDownLeft, ArrowRight, Banknote, Building2, CreditCard, History, ReceiptText, ScanLine, Smartphone, WalletCards, Zap } from 'lucide-react'
import { useLanguage } from '../../../context/LanguageContext.jsx'
import PracticeWorkspace from '../components/PracticeWorkspace.jsx'
import RecentPracticeList from '../components/RecentPracticeList.jsx'
import { ContactRail, SearchContacts, SectionTitle } from '../components/PracticeComponents.jsx'

function WalletHome({ search, setSearch, balance, history, startPayment, setScreen, openDemo }) {
  const { t } = useLanguage()
  const actions = [
    { key: 'scanPay', icon: ScanLine, action: () => setScreen('scan') },
    { key: 'toMobile', icon: Smartphone, action: () => startPayment() },
    { key: 'toBank', icon: Building2, action: () => openDemo(t.toBank) },
    { key: 'balanceHistory', icon: History, action: () => setScreen('history') },
  ]
  const bills = [
    { key: 'mobileRecharge', icon: Smartphone }, { key: 'electricity', icon: Zap },
    { key: 'water', icon: ArrowDownLeft }, { key: 'broadband', icon: CreditCard },
  ]
  return <div className="wallet-home">
    <div className="wallet-hero"><div className="wallet-hero-copy"><span className="wallet-eyebrow">{t.walletBalance}</span><strong>₹{balance.toLocaleString('en-IN')}</strong><small>{t.safeBanner}</small></div><span className="wallet-hero-icon"><WalletCards size={27}/></span><div className="wallet-hero-actions"><button onClick={() => setScreen('history')}><History size={16}/>{t.historyTab}</button><button onClick={() => setScreen('profile')}><Banknote size={16}/>{t.profileTab}</button></div></div>
    <SearchContacts value={search} onChange={setSearch}/>
    <section className="wallet-group"><SectionTitle eyebrow={t.transferSection} title={t.sendMoney}/><div className="wallet-action-grid">{actions.map(({ key, icon: Icon, action }) => <button key={key} onClick={action}><span><Icon size={22}/></span><strong>{t[key]}</strong></button>)}</div></section>
    <section className="wallet-group"><SectionTitle eyebrow={t.recentContacts} title={t.toMobile}/><ContactRail query={search} onChoose={startPayment}/></section>
    <section className="wallet-group wallet-bills"><SectionTitle eyebrow={t.demoOnly} title={t.rechargeBills} action={t.demo} onAction={() => openDemo(t.rechargeBills)}/><div className="wallet-bill-grid">{bills.map(({ key, icon: Icon }) => <button key={key} onClick={() => openDemo(t[key])}><span><Icon size={20}/></span><strong>{t[key]}</strong><small>{t.demo}</small></button>)}</div></section>
    <div className="wallet-trust-line"><ReceiptText size={17}/>{t.brandNote}</div>
    <RecentPracticeList history={history} onHistory={() => setScreen('history')}/>
  </div>
}

export default function WalletPay(props) {
  return <PracticeWorkspace appId="wallet" appName="WalletPay" theme="wallet" {...props} renderHome={(screenProps) => <WalletHome {...screenProps}/>}/>;
}
