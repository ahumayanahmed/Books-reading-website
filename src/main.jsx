import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { router } from './router/Rout..jsx'
import { RouterProvider } from 'react-router'
import { ToastContainer } from 'react-toastify'
import Context from './context/Context.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Context>
      <RouterProvider router={router} />
      <ToastContainer/>
    </Context>
      
  </StrictMode>,
)
