import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Placements from './pages/Placements';
import Facilities from './pages/Facilities';
import Scholarship from './pages/Scholarship';
import Home from './pages/Home';
import Committee from './pages/Governance/Committee';
import Administration from './pages/Governance/Administration';
import Department from './pages/Department';
import ManageNews from './pages/Managenews';
import Admin from './pages/Admin';
import Admissions from './pages/Admissions';
import Alumni from './pages/Alumni';
import NIRF from './pages/NIRF';
import Others from './pages/Others';
<<<<<<< HEAD
import Activity from './pages/Activity';
import Achievement from './pages/Achievement';
=======
>>>>>>> f5d5ded78779a7deff0809c479721bf4fb1ee91a

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Placements */}
        <Route path="/placements" element={<Navigate to="/placements/about-us" />} />
        <Route path="/placements/:subpage" element={<Placements />} />

        {/* Students */}
        <Route path="/students/facilities" element={<Facilities />} />
        <Route path="/students/scholarships" element={<Scholarship />} />

        {/* Admissions */}
        <Route path="/admissions" element={<Navigate to="/admissions/undergraduate-btech" />} />
        <Route path="/admissions/:subpage" element={<Admissions />} />

        {/* Department (multi-level) */}
        <Route path="/department/:deptSlug/:subSlug?" element={<Department />} />

        {/* Governance */}
        <Route path="/governance" element={<Navigate to="/governance/committee" replace />} />

        {/* Committee */}
        <Route
          path="/governance/committee"
          element={<Navigate to="/governance/committee/board-of-governors" replace />}
        />
        <Route path="/governance/committee/:subpage" element={<Committee />} />

        {/* Administration */}
        <Route
          path="/governance/administration"
          element={<Navigate to="/governance/administration/chairman" replace />}
        />
        <Route path="/governance/administration/:subpage" element={<Administration />} />

        {/* Admin & ManageNews */}
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/ManageNews" element={<ManageNews />} />

        {/* Alumni */}
        <Route path="/alumni" element={<Navigate to="/alumni/member-login" />} />
        <Route path="/alumni/:subpage" element={<Alumni />} />

        {/* NIRF */}
        <Route path="/nirf" element={<Navigate to="/nirf/nirf-2025" />} />
        <Route path="/nirf/:subpage" element={<NIRF />} />

        {/* Others */}
        <Route path="/others" element={<Navigate to="/others/consultancy" />} />
        <Route path="/others/:subpage" element={<Others />} />
        <Route path="/students/activities" element={<Activity/>} />
        <Route path="/students/achievements" element={<Achievement />} />
        
      </Routes>
    </BrowserRouter>
  );
};

export default App;
