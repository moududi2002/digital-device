import { createRoot } from 'react-dom/client'
import '@fontsource/tiro-bangla/400.css'
import '@fontsource-variable/anek-bangla/wght.css'
import './styles.css'
import { App } from './App'

createRoot(document.getElementById('root')!).render(<App />)
if (import.meta.env.PROD && 'serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}))
