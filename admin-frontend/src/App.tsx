import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Front from "./Front";
import Scholarship from "./components/Scholarship"; //  for Scholarships
// import Activities from "./Activities"; // Another example 
// import Clubs from "./Clubs"; // Another example 
import AddScholarship from "./components/AddScholarship";
import EditScholarship from "./components/EditScholarship";
import UpdateEvent from "./components/EventUpdate";
import React from "react";
import UpdateStudent from "./components/StudentUpdate";
// import { menuItems } from "./menuItems";

function App() {
  return (
    <Router>
      <Routes>
        {/* Load Front.tsx as the main layout with sidebar */}
        <Route path="/" element={<Front />} />
        <Route path="/students/scholarships" element={<Scholarship />} />
        <Route path="/students/scholarships/add" element={<AddScholarship />} />
        <Route path="/students/scholarships/edit/:id" element={<EditScholarship />} />
        <Route path="/update/events" element={<UpdateEvent/>}/> 
        <Route path="/students/updates" element={<UpdateStudent/>}/> 
      
      </Routes>
    </Router>
  );
}

export default App;
