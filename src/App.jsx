

import React, { useContext } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom"
import Register from './components/Register/Register'
import Login from './components/Login/Login'
import Navbar from './components/Navbar/Navbar'
import Home from './components/Home/Home'
import ProductsDet from './components/ProductsDet/ProductsDet'  // أضف هذا
import UserContextProvider, { UserContext } from './components/context/UserContext'
import CartContextProvider from './components/context/CartContext'
import DisCartContext from './components/Cart/DisCartContext'
import Categories from './Categories/Categories'
import Footer from './components/Footer/Footer'
import ProtuctRoute from './components/ProtuctRoute/protectRoute'

export default function App() {
  return (
    <div>
      <UserContextProvider>
        <CartContextProvider>
          <BrowserRouter>
            <Navbar />
            <Routes>
           
              <Route path='/register' element={<Register />} />
              <Route path='/login' element={<Login />} />
              <Route path='/' element={<Navigate to="/register" />} />
              
          
              <Route path='/home' element={
                <ProtuctRoute>
                  <Home />
                </ProtuctRoute>
              } />
              
              <Route path='/productDet/:id' element={
                <ProtuctRoute>
                  <ProductsDet />
                </ProtuctRoute>
              } />
              
              <Route path='/cart' element={
                <ProtuctRoute>
                  <DisCartContext />
                </ProtuctRoute>
              } />
              
              <Route path='/categories' element={
                <ProtuctRoute>
                  <Categories />
                </ProtuctRoute>
              } />
            </Routes>
            <Footer />
          </BrowserRouter>
        </CartContextProvider>
      </UserContextProvider>
    </div>
  )
}