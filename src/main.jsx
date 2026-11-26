import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import Mycontext from './context/context.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter >
    <Mycontext>
      <App />
      </Mycontext>
    </BrowserRouter>
  </StrictMode>
)