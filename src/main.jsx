import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './components/pages/Home.jsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import Cart from './components/pages/Cart.jsx'
import Register from './components/pages/Register.jsx'
import Login from './components/pages/Login.jsx'
import Layout from './components/common/Layout.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path='/' element={<Home />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='*' element={<h1>404 Not Found</h1>} />
      </Route>
    </Routes>
  </BrowserRouter>
)
