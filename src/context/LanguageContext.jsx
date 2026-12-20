import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { translations } from '../data/translations.js'
import { upiTranslations } from '../features/upi/upiTranslations.js'
import { learningTranslations } from '../features/learning/learningTranslations.js'
import { frontendTranslations } from '../data/frontendTranslations.js'
import { checkerTranslations } from '../features/checker/checkerTranslations.js'
import { recoveryTranslations } from '../features/recovery/recoveryTranslations.js'
import { voiceTranslations } from '../features/voice/voiceTranslations.js'

const LanguageContext = createContext(null)
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => { try { return localStorage.getItem('safesandbox.language') === 'hi' ? 'hi' : 'en' } catch { return 'en' } })
  useEffect(() => { document.documentElement.lang = language }, [language])
  const changeLanguage = (next) => { setLanguage(next); try { localStorage.setItem('safesandbox.language', next) } catch {} }
  const value = useMemo(() => ({
    language,
    setLanguage: changeLanguage,
    t: {
      ...translations[language],
      ...upiTranslations[language],
      ...learningTranslations[language],
      ...frontendTranslations[language],
      ...checkerTranslations[language],
      ...recoveryTranslations[language],
      ...voiceTranslations[language],
    },
  }), [language])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
export const useLanguage = () => useContext(LanguageContext)
