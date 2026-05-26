import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Project from './components/Project.jsx'
createRoot(document.getElementById('root')).render(
  <Project></Project>,
)
