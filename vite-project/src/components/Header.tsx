import React from 'react';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="search-bar">
        <input type="text" placeholder="Search songs, artists..." />
        <button>🔍</button>
      </div>
      <div className="header-actions">
        <button className="language-btn">VI</button>
        <button className="register-btn">Register</button>
        <button className="login-btn">Login</button>
      </div>
    </header>
  );
};

export default Header;