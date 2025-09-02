import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navigation: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-content">
        <Link to="/" className="logo">
          🎵 EthnoArchive
        </Link>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/browse">Browse</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>
        
        <ul className="nav-links">
          
          
          {isAuthenticated ? (
            <>
              <li><Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.2rem' }}>👤</span>
                <span>{user?.username}</span>
              </Link></li>
              <li><button onClick={handleLogout} className="btn btn-secondary">Logout</button></li>
            </>
          ) : (
            <>
              <li><button 
                onClick={() => navigate('/login')} 
                className="btn btn-secondary"
              >Login</button></li>
              <li><button 
                onClick={() => navigate('/signup')} 
                className="btn btn-primary"
              >Sign Up</button></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
