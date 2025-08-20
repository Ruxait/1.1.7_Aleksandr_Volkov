import { StrictMode } from 'react'
import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const header = createElement('h1', {}, 'To live is to fight')
createRoot(document.getElementById('root')).render(header)

