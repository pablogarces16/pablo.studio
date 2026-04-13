import { createBrowserRouter, RouterProvider } from 'react-router'
import { RootLayout } from '@/layouts/RootLayout'
import { Home } from '@/pages/Home/Home'
import { Project } from '@/pages/Project/Project'
import { About } from '@/pages/About/About'

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'project/:slug', element: <Project /> },
      { path: 'about', element: <About /> },
    ],
  },
])

export function App() {
  return <RouterProvider router={router} />
}
