import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

const header = createElement('h3', {}, 'To live is to fight ©')
createRoot(document.getElementById('root')).render(header)

