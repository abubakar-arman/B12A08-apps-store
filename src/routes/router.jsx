import { createBrowserRouter } from "react-router"
import Root from '../layouts/Root.jsx'
import AppNotFound from '../pages/AppNotFound.jsx'
import PageNotFound from "../pages/PageNotFound.jsx"
import { lazy, Suspense } from "react"
import Spinner from "../components/Spinner.jsx"

// Lazy load components
const Home = lazy(() => import('../pages/Home.jsx'))
const AllApps = lazy(() => import('../pages/AllApps.jsx'))
const AppDetail = lazy(() => import('../pages/AppDetail.jsx'))
const InstalledApps = lazy(() => import("../pages/InstalledApps.jsx"))

const router = createBrowserRouter([
    {
        path: '/',
        element: <Root />,
        children: [
            {
                path: '/',
                element:
                    <Suspense fallback={<Spinner />}>
                        <Home />
                    </Suspense>,
                loader: () => fetch('/data.json').then((res) => res.json()).then(data => data)
            },
            {
                path: '/all-apps',
                element:
                    <Suspense fallback={<Spinner />}>
                        <AllApps />
                    </Suspense>,
                loader: () => fetch('/data.json').then(res => res.json()).then(data => data)
            },
            {
                path: '/app-detail/:id',
                element:
                    <Suspense fallback={<Spinner />}>
                        <AppDetail />
                    </Suspense>,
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
                element:
                    <Suspense fallback={<Spinner />}>
                        <InstalledApps />
                    </Suspense>,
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