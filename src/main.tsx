import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";
import AuthContextProvider from './context/AuthContext.tsx'
import { ProjectsContextProvider } from './context/ProjectsContext.tsx'
import { UsersContextProvider } from './context/UsersContext.tsx'
import favicon from './assets/nav-logo.png'

const faviconLink =
  document.querySelector<HTMLLinkElement>("link[rel='icon']") ??
  document.createElement('link')

faviconLink.rel = 'icon'
faviconLink.type = 'image/png'
faviconLink.href = favicon
document.head.appendChild(faviconLink)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthContextProvider>
      <ProjectsContextProvider>
      <UsersContextProvider>
    <App />
      </UsersContextProvider>
      </ProjectsContextProvider>
    </AuthContextProvider>
  </StrictMode>,
)
