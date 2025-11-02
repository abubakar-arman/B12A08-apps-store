import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './layouts/Root.jsx'
import Hero from './components/Hero.jsx'
import States from './components/States.jsx'
import TopApps from './components/TopApps.jsx'
import Home from './pages/Home.jsx'
import AllApps from './pages/AllApps.jsx'
import AppDetail from './pages/AppDetail.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    children: [
      {
        path: '/',
        element: <Home />,
        loader: () => fetch('/data.json').then((res) => res.json()).then(data => data)
      },
      {
        path: '/all-apps',
        element: <AllApps />,
        loader: () => fetch('/data.json').then(res => res.json()).then(data => data)
      },
      {
        path: '/app-detail/:id',
        element: <AppDetail />,
        loader: () => {
          return fetch('/data.json')
            .then(res => res.json())
            .then(data => data)
        }
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}>
    </RouterProvider>
  </StrictMode>,
)
