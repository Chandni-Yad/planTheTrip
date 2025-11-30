import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CreateTrip from './create-trips/index.jsx'
import { createBrowserRouter ,RouterProvider} from 'react-router-dom'
import Header from './components/custom/Header.jsx'
import ShowTravelPage from './show-trips/index.jsx'
const router = createBrowserRouter(
  [
    {
      path:'/',
      element:<App/>
    },
    {
      path:'/create-trip',
      element:<CreateTrip/>
    },
    {
      path:'/show-trips',
      element:<ShowTravelPage/>
    }
  ]
)
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Header/>
    <RouterProvider router={router}/>
  </React.StrictMode>
)
