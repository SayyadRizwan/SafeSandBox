import { Minus, Plus } from 'lucide-react'
import { useTextSize } from '../context/TextSizeContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function TextSizeControl() {
  const { changeSize, canDecrease, canIncrease, size } = useTextSize()
  const { t } = useLanguage()
  return <div className="text-size-control" role="group" aria-label={t.textSize}>
    <button type="button" onClick={() => changeSize(-1)} disabled={!canDecrease} aria-label={t.smallerText}><Minus size={16}/></button>
    <span aria-live="polite" className="text-size-label">{t.textSize}: {t[`size_${size}`]}</span>
    <button type="button" onClick={() => changeSize(1)} disabled={!canIncrease} aria-label={t.largerText}><Plus size={16}/></button>
  </div>
}
