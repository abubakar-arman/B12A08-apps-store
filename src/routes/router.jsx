import { createBrowserRouter } from "react-router"
import Root from '../layouts/Root.jsx'
import Home from '../pages/Home.jsx'
import AllApps from '../pages/AllApps.jsx'
import AppDetail from '../pages/AppDetail.jsx'
import AppNotFound from '../pages/AppNotFound.jsx'
import PageNotFound from "../pages/PageNotFound.jsx"
import InstalledApps from "../pages/InstalledApps.jsx"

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
                loader: async ({ params }) => {
                    const res = await fetch('/data.json')
                    if (!res.ok) throw new Error('Failed to fetch data')
                    const data = await res.json()
                
                    const app = data.find(item => item.id === Number(params.id))
                    return app || null
                }
            },
            {
                path: '/installed-apps',
                element: <InstalledApps />,
                loader: () => fetch('/data.json').then(res => res.json()).then(data => data)
            },
            {
                path: '/app-not-found',
                element: <AppNotFound />
            },
            {
                path: '/*',
                element: <PageNotFound />
            }
        ]
    }
])

export default router