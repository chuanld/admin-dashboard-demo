import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import { lazy, Suspense } from 'react'
import LoadingSpiner from '../components/ui/LoadingSpiner'
import ProtectedRoute from './ProtectedRoute'
import ErrorBoundary from '../components/ui/ErrorBoundary'

//lazy loading routes
const Dashboard = lazy(() => import('./Dashboard/DashboardPage'))
const Editor = lazy(() => import('./Editor/EditorPage'))
const Search = lazy(() => import('./Searchs/SearchPage'))
const MainLayout = lazy(() => import('../components/layout/MainLayout'))
const LoginFormMock = lazy(()=> import('./Login/LoginForm.mock'))

const router = createBrowserRouter([
    {
        path: '/login',
        element: <Suspense fallback={<LoadingSpiner />}><LoginFormMock /></Suspense>,
        
    },
    {
        path: '/',
        element: (
            <ProtectedRoute>
                <Suspense fallback={<LoadingSpiner />}><MainLayout /></Suspense>
            </ProtectedRoute>
        ),
        children: [
            { path: 'dashboard', element: <Dashboard/>},
            { path: 'editor', element: <Editor />},
            { path: 'search', element: <Search />},
        ],
        errorElement: <ErrorBoundary>errror</ErrorBoundary>
    }
])

export const AppRoutes = () => <RouterProvider router={router} />