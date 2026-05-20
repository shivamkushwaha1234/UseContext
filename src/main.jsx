import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Reporting from './Reporting.jsx'
import Pending from "./Pending.jsx"
import About from "./About.jsx"
import InterviewContext from './contexts/interview.jsx'
import {createBrowserRouter,RouterProvider} from "react-router-dom"
import {initialReviewedItems} from "./data.js"
// const initialReviewedItems=[
//   {url:'https://linkedin/fake1',interviewed:false},
//   {url:'https://linkedin/fake2',interviewed:true},
//   {url:'https://linkedin/fake3',interviewed:true},
//   {url:'https://linkedin/fake4',interviewed:false},
// ];
const router=createBrowserRouter([{
  path:"/",
  element:<App/>,
  children:[{

    element:<About/>,
    index:true
  },{
    path:"/reporting",
    element:<Reporting/>,
  },
{
  path:"/pending",
  element:<Pending/>
}]
},
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <InterviewContext.Provider value={{initialReviewedItems}}>
    <RouterProvider router={router}/>
    </InterviewContext.Provider>
  </StrictMode>,
)
// agar multiple values ya multiple functions pass karne hein to it is better ki ham ek hi object mein 
//sari values ko eclose karle aur pass karle
