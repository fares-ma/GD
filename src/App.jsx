// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import Home from './Component/Home'

// import {createBrowserRouter,RouterProvider} from "react-router-dom"
// import AboutUs from './Component/AboutUs/AboutUs'
// import Doctors from './Component/Doctors/Doctors'
// import Contact from './Component/Contact/Contact'
// import Navbar from './Component/Navbar/Navbar'
// import Layouts from './Component/LayOuts/Layouts'
// import Appointement from './Component/Appointement/Appointement'
// import Specialties from './Component/Specialties/Specialties'
// import Footer from './Component/Footer/Footer'
// import Departments from './Component/Departments/Departments'
// import Login from './Component/Login/Login'


// function App() {
//   const [count, setCount] = useState(0)


//   let x = createBrowserRouter ([
//     {path: "" , element : <Layouts/>, children : [
//       {index : true , element : <Home/>},
//       {path: "AboutUs" , element : <AboutUs/>},
//     {path  : "Doctors" , element : <Doctors/>},
//     {path : "contact" , element : <Contact/>},
//      {path : "department" , element : <Departments/>},
//     {path : "Appointement" , element : <Appointement/>},
//     {path : "Specialties" , element : <Specialties/>},
//     {path : "login" , element : <Login/>},

    

//     ]}
//   ])
//   return (
//     <>
// <RouterProvider router={x}></RouterProvider>
//     </>
//   )
// }

// export default App

import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layouts from './Component/LayOuts/Layouts'
import Home from './Component/Home'
import AboutUs from './Component/AboutUs/AboutUs'
import Doctors from './Component/Doctors/Doctors'
import Contact from './Component/Contact/Contact'
import Departments from './Component/Departments/Departments'
import Appointement from './Component/Appointement/Appointement'
import Specialties from './Component/Specialties/Specialties'
import Login from './Component/Login/Login'
import Cardiology from './Component/Cardiology/Cardiology'
import Neurology from './Component/Neurology/Neurology'
import LoginPatient from './Component/LoginPatient/LoginPatient'
import SignUp from './Component/SignUp/SignUp'
import SignUpPatient from './Component/SignUpPatient/SignUpPatient'
import SignUpDoctor from './Component/SignUpDoctor/SignUpDoctor'
import ForgetPassword from './Component/ForgetPassword/ForgetPassword'
import checkEmail from './Component/CheckEmail/CheckEmail'
import CheckEmail from './Component/CheckEmail/CheckEmail'
import Verify from './Component/Verify/Verify'
import NewPassword from './Component/NewPassword/NewPassword'
import FavoriteDoctors from './Component/DoctorApppoint/FavoriteDoctors'
import DoctorsProfile from './Component/DoctorApppoint/DoctorsProfile'
import ProtectedRoute from './Component/ProtectedRoute'
import MyAppointments from './Component/MyAppointments/MyAppointments'
import Profile from './Component/Profile/Profile'
import Settings from './Component/Settings/Settings'
import NotFound from './Component/NotFound/NotFound'

const router = createBrowserRouter([
  
  { path: "/", element: <Login /> },
  { path: "Login", element: <LoginPatient /> },
  
  { path: "SignUp", element: <SignUp /> },
  { path: "Patient", element: <SignUpPatient /> },
  { path: "Doctor", element: <SignUpDoctor /> },
  { path: "ForgetPassword", element: <ForgetPassword /> },
  { path: "checkEmail", element: <CheckEmail /> },
  { path: "verify", element: <Verify /> },
  { path: "NewPassword", element: <NewPassword /> },

  {
    path: "/",
    element: <Layouts />,
    children: [
      { path: "home", element: <ProtectedRoute><Home /></ProtectedRoute> },
      { path: "AboutUs", element: <AboutUs /> },
      { path: "Doctors", element: <ProtectedRoute><Doctors /></ProtectedRoute> },
      { path: "contact", element: <Contact /> },
      { path: "department", element: <Departments /> },
      { path: "Appointement", element: <ProtectedRoute><Appointement /></ProtectedRoute> },
      { path: "Specialties", element: <Specialties /> },
      { path: "Cardiology", element: <Cardiology /> },
      { path: "Neurology", element: <Neurology /> },
      { path: "FavoriteDoctors", element: <ProtectedRoute><FavoriteDoctors /></ProtectedRoute> },
      { path: "DoctorsProfile", element: <ProtectedRoute><DoctorsProfile /></ProtectedRoute> },
      { path: "MyAppointments", element: <ProtectedRoute><MyAppointments /></ProtectedRoute> },
      { path: "Profile", element: <ProtectedRoute><Profile /></ProtectedRoute> },
      { path: "Settings", element: <ProtectedRoute><Settings /></ProtectedRoute> },
    ]
  },
  { path: "*", element: <NotFound /> }
])

function App() {
  return <RouterProvider router={router} />
}

export default App