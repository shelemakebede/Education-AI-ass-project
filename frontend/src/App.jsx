import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Tutor from "./pages/Tutor";
import Quiz from "./pages/Quiz";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <Navbar />
        <Routes>
          <Route path="/tutor" element={<Tutor />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="*" element={<Tutor />} />
        </Routes>
      </div>
    </Router>
  );
}