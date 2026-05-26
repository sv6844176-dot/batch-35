import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Toggle from './Toggle.jsx'
import Theme from './components/Theme.jsx'
import Counte from './components/Count.jsx'
import Counter from './components/Negativevalues.jsx'
import Parent from './components/props.jsx'
import Parent2 from './components/Parent2.jsx'
import Parent3 from './components/Parent3.jsx'
import State from './components/State.jsx'
import Input from './components/Input.jsx'
import Update from './components/Name+email.jsx'
createRoot(document.getElementById('root')).render(
  <Update></Update>,
)
