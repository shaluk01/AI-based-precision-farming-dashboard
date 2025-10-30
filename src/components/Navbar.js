import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  
  // Don't show navbar on login page
  if (location.pathname === '/' || location.pathname === '/login') {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/dashboard" className="navbar-brand">
            Precision Farming AI
          </Link>
          <ul className="navbar-nav">
            <li>
              <Link to="/dashboard">Disease Detection</Link>
            </li>
            <li>
              <Link to="/profile">AI Profile</Link>
            </li>
            <li>
              <Link to="/login">Logout</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

