import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import Home from './pages/home'
import Profile from './pages/profile'
import { createBrowserRouter } from 'react-router'
import Academic from './features/academic/academic'
import SidebarLayout from './layouts/SidebarLayout'
import { SubjectProvider } from './features/academic/hooks/useSubject'
import Financial from './features/financial/financial'
import Auth from './features/auth/Auth'
import { AuthProvider } from './features/auth/context/AuthContext'
import ProtectedRoute from './features/auth/components/ProtectedRoute'
import PublicOnlyRoute from './features/auth/components/PublicOnlyRoute'

// --- ROUTER ---
const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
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
          {
            path: '/profile',
            element: <Profile />,
          },
        ]
      }
    ]
  },
  {
    element: <PublicOnlyRoute />,
    children: [
      {
        path: '/auth',
        element: <Auth />,
      }
    ]
  }
])
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <SubjectProvider>
        <RouterProvider router={router} />
      </SubjectProvider>
    </AuthProvider>
  </StrictMode>,
)
