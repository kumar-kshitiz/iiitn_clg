import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Placements from './pages/Placements';
import Facilities from './pages/Facilities';
import Scholarship from './pages/Scholarship';
import Home from './pages/Home';
import Governance from './pages/Governance';
import Department from './pages/Department';
import Kuchbhi from './pages/Kuchbhi';
import ManageNews from "./pages/ManageNews";
import ManageEvents from "./pages/ManageEvents";
import Admin from "./pages/Admin";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/placements" element={<Navigate to="/placements/about-us" />} />
        <Route path="/placements/:subpage" element={<Placements />} />
        <Route path="/students/facilities" element={<Facilities />} />
        <Route path="/students/scholarships" element={<Scholarship />} />
        <Route path="/governance/*" element={<Governance />} />
        <Route path="/department/:subpage" element={<Department />} />
        <Route path="/governance/:subpage/*" element={<Governance />} />
        
        <Route path="/admissions/Postgraduate" element={<Kuchbhi />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/ManageNews" element={<ManageNews />} />
        
      </Routes>
    </BrowserRouter>
  );
};

export default App;
