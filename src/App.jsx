import React from 'react'
import LandingPage from './vendorDashboard/components/pages/LandingPage'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import ErrorPage from './vendorDashboard/components/pages/ErrorPage'
const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
\        <Route path='/*' element={<ErrorPage/>}/>
\      </Routes>
      
    </div>
  )
}

export default App
