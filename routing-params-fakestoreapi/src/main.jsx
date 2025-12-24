import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap-icons/font/bootstrap-icons.min.css"

import App from './App.jsx'
import { FakeStoreIndex } from './RoutingParamsDemo/fakestore-index.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FakeStoreIndex />
  </StrictMode>,
)
