import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './routes/Home/Home/index.tsx'
import Produtos from './routes/Home/Produtos/index.tsx' 
import EditarProdutos from './routes/Home/EditarProdutos/index.tsx'
import Error from './routes/Home/Error/index.tsx'

const router = createBrowserRouter([
  {
    path: "/",
    element:<App/>,
    errorElement:<Error/>,
    children: [
      {
        path: "/",
        element:<Home/>
      },
      {
        path: "/produtos",
        element:<Produtos/>
      },
      {
        path:"/produtos/editar/:id",
        element:<EditarProdutos/>
      }
    ]

  }
])




createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
