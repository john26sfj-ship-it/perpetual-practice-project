import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { CounterProvider } from './state/CounterContext.jsx'
import { NameProvider } from './state/NameContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NameProvider>
      <CounterProvider>
        <App />
      </CounterProvider>
    </NameProvider>
  </StrictMode>,
)
