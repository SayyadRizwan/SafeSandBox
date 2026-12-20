import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../../../context/LanguageContext.jsx'
import VoiceAnswerButton from '../../voice/VoiceAnswerButton.jsx'

export default function ResponseOptions({ options, language, onChoose, disabled }) {
  const { t } = useLanguage()
  return <div className="learning-response-wrap">
    <div className="learning-response-options" role="group" aria-label={t.chooseAnswer}>
      {options.map((option, index) => <button type="button" key={option.id} onClick={() => onChoose(option.id)} disabled={disabled} className="learning-response-button"><span className="response-letter">{String.fromCharCode(65 + index)}</span><span>{option.text[language]}</span><ArrowRight size={18}/></button>)}
    </div>
    <div className="learning-voice-answer-wrap">
      <VoiceAnswerButton options={options} onConfirm={onChoose} disabled={disabled}/>
    </div>
  </div>
}
