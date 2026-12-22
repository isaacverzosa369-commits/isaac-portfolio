import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter/index.css'
import 'lenis/dist/lenis.css'
import './index.css'
import App from './App'
import { playHoverSound } from './components/navSound'

document.addEventListener('pointerover', playHoverSound)

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
