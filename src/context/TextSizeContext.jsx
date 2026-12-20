import { createContext, useContext, useEffect, useState } from 'react'

const TextSizeContext = createContext(null)
const sizes = ['standard', 'large', 'extra']
const scales = { standard: 1, large: 1.15, extra: 1.3 }
const key = 'safesandbox.textSize'

export function TextSizeProvider({ children }) {
  const [size, setSize] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return sizes.includes(saved) ? saved : 'standard'
    } catch { return 'standard' }
  })
  useEffect(() => {
    document.documentElement.style.setProperty('--text-scale', scales[size])
    try { localStorage.setItem(key, size) } catch { /* Storage can be unavailable. */ }
  }, [size])
  const changeSize = (direction) => setSize((current) => sizes[Math.max(0, Math.min(sizes.length - 1, sizes.indexOf(current) + direction))])
  return <TextSizeContext.Provider value={{ size, changeSize, canDecrease: size !== sizes[0], canIncrease: size !== sizes[2] }}>{children}</TextSizeContext.Provider>
}

export const useTextSize = () => useContext(TextSizeContext)
