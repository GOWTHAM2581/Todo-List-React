import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

//import {App,Welcome} from './App.jsx'
//import Hooks from './Hooks.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <App/>
  </StrictMode>,
)
