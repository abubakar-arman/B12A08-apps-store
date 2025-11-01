import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './layouts/Root.jsx'
import Hero from './components/Hero.jsx'
import States from './components/States.jsx'
import TopApps from './components/TopApps.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    children: [
      {
        path: '/',
        element: <>
          <Hero />
          <States />
          <TopApps />
        </>,
        loader: () => fetch('data.json').then((res) => res.json()).then(data => data)
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
