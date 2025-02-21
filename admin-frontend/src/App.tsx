import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Front from "./Front";
import Scholarship from "./components/Scholarship"; //  for Scholarships
// import Activities from "./Activities"; // Another example 
// import Clubs from "./Clubs"; // Another example 
import AddScholarship from "./components/AddScholarship";
import EditScholarship from "./components/EditScholarship";
import News from "./components/AddNews";
import EditNews from "./components/Editnews";
import React from "react";

function App() {
  return (
    <Router>
      <Routes>
        {/* Load Front.tsx as the main layout with sidebar */}
        <Route path="/" element={<Front />} />
        <Route path="/students/scholarships" element={<Scholarship />} />
        <Route path="/students/scholarships/add" element={<AddScholarship />} />
        <Route path="/students/scholarships/edit/:id" element={<EditScholarship />} />
        <Route path="/news-updates/news/add" element={<News />} />
        <Route path="/news-updates/news/edit/:id" element={<EditNews />} />
        {/* <Route path="/students/activities" element={<Activities />} />
        <Route path="/students/clubs" element={<Clubs />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
