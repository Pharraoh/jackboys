import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import your page components
import Jackboys from './components/Jackboys'; // This is your Home Page
import Merch from './components/Merch';
import Tour from './components/Tour';
import Archive from './components/Archive';

function App() {
  return (
    <Router>
      <Routes>
        {/* The "/" path is your Homepage */}
        <Route path="/" element={<Jackboys />} />
        
        {/* The other pages */}
        <Route path="/merch" element={<Merch />} />
        <Route path="/tour" element={<Tour />} />
        <Route path="/archive" element={<Archive />} />
      </Routes>
    </Router>
  );
}

export default App;