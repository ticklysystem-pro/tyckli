import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { BrandManual } from './pages/BrandManual';
export function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/brand" element={<BrandManual />} />
    </Routes>);

}