import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import HomePage from './pages/HomePage';
import AppDetailPage from './pages/AppDetailPage';
import './App.css';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="apps/:appId" element={<AppDetailPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
