import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import i18n from './i18n'

import { SoundProvider } from './context/SoundContext.jsx'

document.documentElement.lang = i18n.resolvedLanguage || 'en'
i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language
})

const root = document.getElementById('root')
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <SoundProvider>
        <App />
      </SoundProvider>
    </BrowserRouter>
  </React.StrictMode>
)

if (root.hasChildNodes() && i18n.resolvedLanguage?.startsWith('en')) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
