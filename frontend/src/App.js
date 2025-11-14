import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import StudentsPage from "./pages/StudentsPage";
import ReportsPage from "./pages/ReportsPage";
import "./App.css";

function AppContent() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <Link to="/" className="logo">
            <span className="logo-icon text-3xl">📚</span>
            <span className="text-2xl font-bold">Grade Master</span>
          </Link>
          <nav className="nav">
            <Link 
              to="/" 
              className={`nav-link transition-all duration-300 flex items-center gap-2 px-4 py-2 rounded-lg ${isActive("/") ? "active bg-white/20" : "hover:bg-white/10"}`}
            >
              <span>👥</span> Students
            </Link>
            <Link 
              to="/reports" 
              className={`nav-link transition-all duration-300 flex items-center gap-2 px-4 py-2 rounded-lg ${isActive("/reports") ? "active bg-white/20" : "hover:bg-white/10"}`}
            >
              <span>📊</span> Reports & Analytics
            </Link>
          </nav>
        </div>
      </header>
      <main className="app-container">
        <Routes>
          <Route path="/" element={<StudentsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
        </Routes>
      </main>
      <footer className="footer">
        <p className="flex items-center justify-center gap-2">
          <span>✨</span> Student Grade Management System © 2024 <span>✨</span>
        </p>
        <p className="text-xs mt-2 opacity-70">Built with React, Express & SQLite</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
