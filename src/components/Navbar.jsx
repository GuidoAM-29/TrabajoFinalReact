import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/global.css';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <header>
      <nav className="navbar">
        <div className="logo" role="img" aria-label="leaf">
          <span className="leaf-icon" role="img" aria-label="leaf">🍃</span> EcoCompost
        </div>
        <ul className="nav-links">
          <li><a href="#" onClick={() => navigate('/main')}>Dashboard</a></li>
          <li><a href="#" onClick={() => navigate('/centros')}>Centros</a></li>
          <li><a href="#" onClick={() => navigate('/solicitud')}>Recolección</a></li>
          <li><a href="#" onClick={() => navigate('/mapa')}>Mapa</a></li>
          <li><a href="#" onClick={() => navigate('/foro')}>Foro</a></li>
        </ul>
        <div className="bell-icon-container" role="img" aria-label="bell">
          <span className="bell-icon" role="img" aria-label="bell">🔔</span>
          <span className="notification-badge">3</span>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
