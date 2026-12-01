import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/index.css'

const rootElement = document.getElementById('root')

// getElementById can return null. Checking it satisfies TypeScript honestly,
// instead of silencing it with a non-null assertion (`!`).
if (!rootElement) {
  throw new Error('Could not find the #root element in index.html')
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
