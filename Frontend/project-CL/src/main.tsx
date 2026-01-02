import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import Home from './pages/home'
import { createBrowserRouter } from 'react-router'
import Academic from './features/academic/academic'
import SidebarLayout from './layouts/SidebarLayout'
import { SubjectProvider } from './features/academic/hooks/useSubject'
import Financial from './features/financial/financial'

const router = createBrowserRouter([
  {
    element: <SidebarLayout />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/academic',
        element: <Academic />,
      },
      {
        path: '/finance',
        element: <Financial />,
      },
    ]
  }
])
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SubjectProvider>
      <RouterProvider router={router} />
    </SubjectProvider>
  </StrictMode>,
)
