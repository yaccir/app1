import { Children, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import App from './App.jsx'

// const approuter=createBrowserRouter([
//    {path:'/',
//       element:<App/>,
//       errorElement:<div>i am error</div>,
//       children:[

//          {
//             path:'/',
//             element:<div>i am home</div>
//          },
//       {
//       path:"/about",
//       element:<div>i am about</div>
//    },
//     {
//       path:"/contact",
//       element:<div>i am contact</div>
//    }

//       ]
      
   
//    },
   


// ])

createRoot(document.getElementById('root')).render(
  
<App/>

)
