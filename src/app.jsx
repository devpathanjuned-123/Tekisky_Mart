import React from 'react'
import './index.css'
import Home from './pages/Home'
import { Routes, Route } from 'react-router-dom'
import CategoryPage from "./pages/CategoryPage";
import SearchResultPage from "./pages/SearchResultPage";
import CartPage from './pages/CartPage'
import Products from './pages/Products';
import MainLayout from '../src/components/Layout/MainLayout'
// pages 
import AboutUs from './pages/AboutUs'
import ContactUs from './pages/ContactUs';
const app = () => {
  return (
    <div>
      <MainLayout>

        <Routes>
          <Route path="/products" element={<Products />} />
          <Route path="/search" element={<SearchResultPage />} />
          <Route path="/" element={<Home />} />
          <Route path="/category/:slug" element={<CategoryPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="contact" element={<ContactUs />} />
        </Routes>

      </MainLayout>

    </div>
  )
}

export default app

