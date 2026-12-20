import { Info } from 'lucide-react'
import SpeakButton from '../features/voice/SpeakButton.jsx'

// Informational presentation only. Any content is supplied by the caller.
export default function EmergencyInfoCard({ label, title, speakText, children }) {
  return <aside className="emergency-info-card">
    <span className="emergency-info-icon" aria-hidden="true"><Info size={22}/></span>
    <div className="emergency-info-content">
      <div className="emergency-info-head">
        <div><span className="eyebrow">{label}</span><h3>{title}</h3></div>
        {speakText && <SpeakButton text={speakText} compact />}
      </div>
      <div>{children}</div>
    </div>
  </aside>
}
