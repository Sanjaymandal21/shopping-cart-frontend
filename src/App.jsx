import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Navbar from './components/Navbar'
import Products from './pages/Products'
import getUserFromServer from './helpers/getUserFromServer'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import "./App.css"
import Footer from './components/Footer'
import NotFound from './pages/NotFound'
import Cancel from './pages/Cancel'
import Success from './pages/Success'

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [user, setUser] = useState(null)
  const [cart, setCart] = useState([])

  const getUser = () => {
    getUserFromServer().then((data) => {
      if (data.success) {
        setUser(data.user)
        setCart(data.user.cart)
      }
    })
  }

  useEffect(() => {
    getUser()
  }, [])

  return (
    <div className={isDarkMode ? 'dark' : 'light'}>
      <BrowserRouter>
        <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} user={user} setUser={setUser} cart={cart} setCart={setCart} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails user={user} cart={cart} setCart={setCart} />} />
          <Route path="/cart" element={<Cart user={user} cart={cart} setCart={setCart} />} />
          <Route path="/login" element={<Login getUser={getUser} setUser={setUser} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/success" element={<Success getUser={getUser} />} />
          <Route path="/cancel" element={<Cancel />} />
          <Route path="/*" element={<NotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  )
}

export default App
