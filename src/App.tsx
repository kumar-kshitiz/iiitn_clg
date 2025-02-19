import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Placements from './pages/Placements';
import Facilities from './pages/Facilities';
import Scholarship from './pages/Scholarship';
import Home from './pages/Home.tsx';
import Governance from './pages/Governance';
import Department from './pages/Department';


// Import other pages/components as needed

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Other routes */}
        <Route path="/" element={<Home/>} />
        <Route path="/placements" element={<Navigate to="/placements/about-us" />} />
        <Route path="/placements/:subpage" element={<Placements />} />
        <Route path="/Students/facilities" element={<Facilities/>} />
        <Route path="/Students/scholarships" element={<Scholarship/>} />
        <Route path="/governance" element={<Navigate to="/governance/board-of-governors" />} />
        <Route path="/governance/:subpage" element={<Governance />} />
        <Route path="/department" element={<Navigate to="/department/basic-science" />} />
        <Route path="/department/:subpage" element={<Department />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
