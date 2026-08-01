import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ theme, toggleTheme }) => {
  return (
    <header className="main-header">
      <div className="nav-container">
        <h2 className="logo">LOG3500</h2>
        <nav>
          <ul className="nav-links">
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/equipe">Équipe</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
        <button onClick={toggleTheme} className="theme-btn">
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </header>
  );
};

export default Header;