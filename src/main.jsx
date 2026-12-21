import React from 'react'
import ReactDOM from 'react-dom/client'
import '@fontsource/montserrat/400.css'
import '@fontsource/montserrat/500.css'
import '@fontsource/montserrat/600.css'
import '@fontsource/montserrat/700.css'
import '@fontsource/montserrat/800.css'
import '@fontsource/noto-sans-telugu/400.css'
import '@fontsource/noto-sans-kannada/400.css'
import '@fontsource/noto-sans-malayalam/400.css'
import '@fontsource/noto-sans-tamil/400.css'
import '@fontsource/noto-sans-devanagari/400.css'
import './lib/fonts' // licensed fonts from src/assets/fonts, if any
import App from './App.jsx'
import './index.css' // THIS IS THE MAGIC LINE THAT LOADS TAILWIND

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
