import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import School from './pages/School';
import LessonPage from './pages/LessonPage';
import Leaderboard from './pages/Leaderboard';

import Coding from './pages/Coding';
import Exams from './pages/Exams';
import Profile from './pages/Profile';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/school" element={<School />} />
          <Route path="/lesson/:id" element={<LessonPage />} />
          <Route path="/coding" element={<Coding />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
