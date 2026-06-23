
//bridge between the components in app.jsx and the web browser
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client' //React’s library to talk to web browsers (React DOM)
import './index.css'
import App from './App.jsx'  //the component created on app.jsx

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
