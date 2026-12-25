import { createRoot } from 'react-dom/client'
import './styles/global.css'
import './styles/animations.css'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'

// Deep links (e.g. /manageraddition) hit 404.html on static hosts, which parks
// the original path here before bouncing to the app shell. Restore it so
// location-based routing inside App sees the path the visitor asked for.
try {
  const redirect = window.sessionStorage.getItem('spa-redirect')
  if (redirect) {
    window.sessionStorage.removeItem('spa-redirect')
    window.history.replaceState({}, '', redirect)
  }
} catch {
  // Storage or history unavailable — nothing to restore.
}

createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>,
)


