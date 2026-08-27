import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap';
import './styles/scss/main.scss';
import App from './App.jsx'

// StrictMode is a development mode that helps to find potential problems in the code, when in production it will be disabled.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
