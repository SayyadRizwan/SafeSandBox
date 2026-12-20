import { ShieldAlert } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
export default function ScenarioCard({ scenario, index, total, selected, onSelect, disabled }) {
  const { language, t } = useLanguage()
  return <article className="scenario-card"><div className="scenario-top"><span className="scenario-number">{t.scenarioNumber.replace('{n}', index + 1)}</span><span className="scenario-counter">{index + 1} {t.of} {total}</span></div><span className="scenario-tag"><ShieldAlert size={15}/>{scenario.tag[language]}</span><h2>{scenario.title[language]}</h2><p className="scenario-story">{scenario.story[language]}</p><fieldset className="answer-list" disabled={disabled}><legend>{t.chooseAnswer}</legend>{scenario.actions.map((action, i) => <label key={action.id} className={`answer-option ${selected === action.id ? 'selected' : ''}`}><span className="choice-letter">{String.fromCharCode(65 + i)}</span><input type="radio" name={`answer-${scenario.id}`} value={action.id} checked={selected === action.id} onChange={() => onSelect(action.id)}/><span>{action.text[language]}</span></label>)}</fieldset></article>
}
