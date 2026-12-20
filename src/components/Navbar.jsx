import { NavLink } from 'react-router-dom'
import { ShieldCheck, Home, BookOpenCheck, WalletCards, ChartNoAxesCombined, SearchCheck, LifeBuoy, Volume2 } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import TextSizeControl from './TextSizeControl.jsx'

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage()
  return <header className="topbar"><div className="topbar-inner">
    <NavLink to="/" className="brand" aria-label={`${t.appName} home`}><span className="brand-icon"><ShieldCheck size={23} strokeWidth={2.2}/></span><span><strong>SafeSandbox</strong><small>{t.tagline}</small></span></NavLink>
    <nav className="nav-links" aria-label={t.home}>
      <NavLink to="/" end><Home size={17}/>{t.home}</NavLink>
      <NavLink to="/learn"><BookOpenCheck size={17}/>{t.learn}</NavLink>
      <NavLink to="/pay"><WalletCards size={17}/>{t.payments}</NavLink>
      <NavLink to="/progress"><ChartNoAxesCombined size={17}/>{t.progress}</NavLink>
      <NavLink to="/checker"><SearchCheck size={17}/>{t.checkerNav}</NavLink>
      <NavLink to="/recovery"><LifeBuoy size={17}/>{t.recoveryNav}</NavLink>
      <NavLink to="/voice"><Volume2 size={17}/>{t.voiceNav}</NavLink>
    </nav>
    <div className="header-settings"><TextSizeControl/><label className="language-select"><span className="sr-only">{t.chooseLanguage}</span><select value={language} onChange={(e) => setLanguage(e.target.value)} aria-label={t.chooseLanguage}><option value="en">English</option><option value="hi">हिन्दी</option></select></label></div>
  </div></header>
}
