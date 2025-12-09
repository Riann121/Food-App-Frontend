import React from 'react'
import Navbar from './components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Cart from './pages/Cart/Cart.jsx'
import PlaceOrder from './pages/placeOrder/PlaceOrder.jsx'
import Home from './pages/Home/home.jsx'
import Footer from './components/Footer/Footer.jsx'
const App = () => {
  return (
    <>
      <div className='app'>
        <Navbar/>
        <Routes>
          <Route path='/' element = {<Home/>}/>
          <Route path='/cart' element = {<Cart/>}/>
          <Route path='/placeOrder' element = {<PlaceOrder/>}/>
        </Routes>      
      </div>
      <Footer/>
    </>
    

  )
}

export default App
