import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Placements from './pages/Placements';
import Facilities from './pages/Facilities';
import Scholarship from './pages/Scholarship';
import Home from './pages/Home';
import Governance from './pages/Governance';
import Department from './pages/Department';
import ManageNews from "./pages/Managenews";
import Admin from "./pages/Admin";
import Admissions from './pages/Admissions';
import Alumni from './pages/Alumni';
import NIRF from './pages/NIRF';
import Others from './pages/Others';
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
        <Route path="/admissions" element={<Navigate to="/admissions/undergraduate-btech" />} />
        <Route path="/admissions/:subpage" element={<Admissions />} />
        <Route path="/department/:subpage" element={<Department />} />
        <Route path="/governance/:subpage/*" element={<Governance />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/ManageNews" element={<ManageNews />} />
        <Route path="/alumni" element={<Navigate to="/alumni/member-login" />} />
        <Route path="/alumni/:subpage" element={<Alumni />} />
        <Route path="/nirf" element={<Navigate to="/nirf/nirf-2025" />} />
        <Route path="/nirf/:subpage" element={<NIRF />} />
        <Route path="/others" element={<Navigate to="/others/consultancy" />} />
        <Route path="/others/:subpage" element={<Others />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
