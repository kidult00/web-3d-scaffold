import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Leva } from 'leva'
import App from './App.jsx'
import './App.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Leva 
      collapsed={false}
      oneLineLabels={false}
      titleBar={{ title: '3D Controls', drag: false }}
    />
    <App />
  </StrictMode>,
)