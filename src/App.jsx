import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Login from './components/Login/Login'
import Cards from './components/Cards/Cards'
import Footer from './components/Footer/Footer'


const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      

      <Routes>
        <Route path='/login' element={<Login />} />
      </Routes>

      <Cards />
      <Footer />  


    </BrowserRouter>
  )
}

export default App