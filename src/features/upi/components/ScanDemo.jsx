import { ArrowLeft, Camera, Check, ScanLine, ShieldCheck } from 'lucide-react'
import { contacts } from '../../../data/contacts.js'
import { useLanguage } from '../../../context/LanguageContext.jsx'

const qrCells = [
  '1111100101111','1000101110001','1010101010101','1010100101101','1111101011111','0000001110000','1011010010111','0100111101001','1110100111110','1001001001011','1011101110010','1000100101101','1111101100111',
]

function PracticeQr() {
  return <div className="practice-qr" aria-hidden="true">{qrCells.join('').split('').map((cell, i) => <i key={i} className={cell === '1' ? 'on' : ''}/>)}</div>
}

export default function ScanDemo({ onBack, onChoose }) {
  const { t } = useLanguage()
  return <section className="scanner-demo">
    <button className="scanner-back" onClick={onBack}><ArrowLeft size={18}/>{t.back}</button>
    <div className="scanner-content"><span className="scanner-icon"><ScanLine size={28}/></span><h2>{t.scanTitle}</h2><p>{t.scanCopy}</p>
      <div className="scanner-window"><div className="scanner-corners"><PracticeQr/></div><span className="scanner-label">{t.qrLabel}</span></div>
      <div className="scanner-notice"><ShieldCheck size={19}/>{t.sampleQr}</div><h3>{t.chooseScanContact}</h3>
      <div className="scanner-contacts">{contacts.map((person) => <button key={person.name} onClick={() => onChoose(person)}><span className={`avatar ${person.color}`}>{person.initials}</span><span>{person.name}</span><Check size={15}/></button>)}</div>
      <p className="scanner-camera-note"><Camera size={15}/>{t.neverPin}</p>
    </div>
  </section>
}
