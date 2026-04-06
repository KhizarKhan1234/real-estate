import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './app/store'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import App from './App.jsx'

import { SocketProvider } from './context/SocketContext.jsx'
import { HelmetProvider } from 'react-helmet-async'
import { preloadCriticalData } from './utils/dataPreloader'
import './utils/axiosConfig';
import ErrorBoundary from './Components/Common/ErrorBoundary';

// Disable logs in production
if (import.meta.env.MODE === 'production') {
  console.log = () => { };
  console.debug = () => { };
  console.info = () => { };
  // keep console.error and console.warn for critical issues
}

// Preload critical data when app starts
preloadCriticalData();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ErrorBoundary>
        <HelmetProvider>
          <SocketProvider>
            <App />
          </SocketProvider>
        </HelmetProvider>
      </ErrorBoundary>
    </Provider>
  </StrictMode>,
)
