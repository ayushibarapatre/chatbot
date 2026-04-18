import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import SignUp from './pages/SignUp'
import SignIn from './pages/SignIn'
import Customize from './pages/Customize'
import Home from './pages/Home'
import Customize2 from './pages/Customize2'

function App() {
  return (
    <Routes>

      {/* ✅ Always open Home */}
      <Route path='/' element={<Home />} />

      {/* ❌ Block signup & signin */}
      <Route path='/signup' element={<Navigate to="/" />} />
      <Route path='/signin' element={<Navigate to="/" />} />

      {/* Optional pages */}
      <Route path='/customize' element={<Customize />} />
      <Route path='/customize2' element={<Customize2 />} />

      {/* Any unknown route → Home */}
      <Route path='*' element={<Navigate to="/" />} />

    </Routes>
  )
}

export default App