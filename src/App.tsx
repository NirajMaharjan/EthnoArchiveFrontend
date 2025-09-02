import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import HomePage from './components/HomePage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import ResultsPage from './components/ResultsPage';
import AboutPage from './components/AboutPage';
import BrowseArchivePage from './components/BrowseArchivePage';
import InstrumentDetailsPage from './components/InstrumentDetailsPage';
import UserProfilePage from './components/UserProfilePage';
import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="App">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/browse" element={<BrowseArchivePage />} />
            <Route path="/instrument/:instrumentId" element={<InstrumentDetailsPage />}/>
            <Route path="/profile" element={<UserProfilePage />} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;