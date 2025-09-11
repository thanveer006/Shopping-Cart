import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SingleProduct from './pages/SingleProduct';
import Cart from './components/Cart';
import Navbar from './components/Navbar';

const App = () => (
  <>
    <Navbar />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/product/:id' element={<SingleProduct />} />
      <Route path='/cart' element={<Cart />} />
      <Route path='*' element={<div className='text-center p-8 text-red-600'>Page Not Found</div>} />
    </Routes>
  </>
);

export default App;
