import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Achievements from './pages/Achievements';
import Certifications from './pages/Certifications';
import CodingRanks from './pages/CodingRanks';
import Placements from './pages/Placements';
import Internships from './pages/Internships';
import Leaderboard from './pages/Leaderboard';
import Gallery from './pages/Gallery';
import StudentProfile from './pages/StudentProfile';
import StudentsDirectory from './pages/StudentsDirectory';
import './styles/global.css';
import './styles/responsive.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/certifications" element={<Certifications />} />
            <Route path="/coding-ranks" element={<CodingRanks />} />
            <Route path="/placements" element={<Placements />} />
            <Route path="/internships" element={<Internships />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/students" element={<StudentsDirectory />} />
            <Route path="/student-profile/:studentId" element={<StudentProfile />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
