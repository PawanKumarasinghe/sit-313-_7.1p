import React from 'react';
import { Link } from 'react-router-dom';
import './styling/Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            DEV@Deakin
          </Link>
        </div>
        
        <div className="search">
          <input type="text" placeholder="Search..." className="search-input" />  
        </div>
        <nav className="nav">
          <Link to="/post" className="nav-link">Post</Link>
          <Link to="/login" className="nav-link">Login</Link>
          
        </nav>
      </div>
    </header>
  );
};

export default Header;
