import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { StitchProvider } from './context/StitchContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import StorePage from './pages/StorePage';
import SearchResultsPage from './pages/SearchResultsPage';

function App() {
  return (
    <Router>
      <StitchProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product/:id" element={<ProductDetailsPage />} />
            <Route path="/store/:id" element={<StorePage />} />
            <Route path="/search" element={<SearchResultsPage />} />
          </Routes>
        </Layout>
      </StitchProvider>
    </Router>
  );
}

export default App;

