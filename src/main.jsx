import React from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { TextSizeProvider } from './context/TextSizeContext.jsx'
import App from './App.jsx'
import './index.css'
import './frontend.css'

createRoot(document.getElementById('root')).render(<React.StrictMode><HashRouter><LanguageProvider><TextSizeProvider><App /></TextSizeProvider></LanguageProvider></HashRouter></React.StrictMode>)
