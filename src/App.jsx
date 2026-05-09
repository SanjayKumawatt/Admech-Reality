import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import Architecture from './Pages/Archeitecture'
import Developers from './Pages/Developers'
import Brokers from './Pages/Broker'
import Solutions from './Pages/Solutions'
import Company from './Pages/About'
import Register from './Pages/Register'
import Legal from './Pages/Legal'
import PlatformSecurity from './Pages/PlatformSecurity'
import Platform from './Pages/Platform'
import Demo from './Pages/Demo'

const App = () => {

  const router=createBrowserRouter([
    {
      path:"/",
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"/platform",
          element:<Platform/>
        },
        {
          path:"/developers",
          element:<Developers/>
        },
        {
          path:"/brokers",
          element:<Brokers/>
        },
        {
          path:"/solutions",
          element:<Solutions/>
        },
        {
          path:"/company",
          element:<Company/>
        },
        {
          path:"/register",
          element:<Register/>
        },
        {
          path:"/demo",
          element:<Demo/>
        },
        // {
        //   path:"/legal",
        //   element:<Legal/>
        // },
        // {
        //   path:"/platform-security",
        //   element:<PlatformSecurity/>
        // },

      ]
    }
  ])
  
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App