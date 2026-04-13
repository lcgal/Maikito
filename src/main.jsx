import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Render header
const headerRoot = document.getElementById('app-header')
headerRoot.innerHTML = `
  <a class="menu-button" href="#center">
    Home
  </a>
  <a class="menu-button" href="#contact">
    Contact
  </a>
`

// Render app content
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
