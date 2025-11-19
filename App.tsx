import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProductProvider } from './ProductContext';
import HomePage from './HomePage';
import ProductDetail from './ProductDetail';
import AddEditPage from './AddEditProduct';

const App: React.FC = () => {
  return (
    <ProductProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/add" element={<AddEditPage  />} />
          <Route path="/edit/:id" element={<AddEditPage  />} />
        </Routes>
      </Router>
    </ProductProvider>
  );
};

export default App;
