// App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from './Pages/Home';
import Course from './Pages/Course';
import Contact from './Pages/Contact';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/course" element={<Course />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}

export default App;
