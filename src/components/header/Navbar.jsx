import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Brand colors
  const colors = {
    orange: '#F4A261',
    green: '#2D6A4F',
    cyan: '#00B4D8',
    darkGreen: '#1B4332',
    darkCyan: '#0096C7',
    white: '#FFFFFF',
    lightGray: '#F8F9FA'
  };

  // Navigation links
  const navLinks = [
    { path: '/', name: 'Home' },
    { path: '/about', name: 'About' },
    { path: '/programs-events', name: 'Events' },
    { path: '/impact-reports', name: 'Impact' },
    { path: '/gallery', name: 'Gallery' },
    { path: '/news', name: 'News' },
    { path: '/faq', name: 'FAQ' },
    { path: '/contact', name: 'Contact' },
  ];

  

  // Check if link is active
  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav 
      className="navbar navbar-expand-lg sticky-top shadow-sm"
      style={{
        backgroundColor: colors.white,
        borderBottom: `3px solid ${colors.green}`
      }}
    >
      <div className="container">
        {/* Logo / Brand */}
        <Link 
          className="navbar-brand fw-bold" 
          to="/"
          style={{
            background: `linear-gradient(135deg, ${colors.orange}, ${colors.green}, ${colors.cyan})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          Cromaria Care Foundation
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{
            backgroundColor: isMobileMenuOpen ? colors.lightGray : 'transparent'
          }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className={`collapse navbar-collapse ${isMobileMenuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.path}>
                <Link
                  className="nav-link fw-semibold mx-2"
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    color: isActive(link.path) ? colors.green : '#6c757d',
                    borderBottom: isActive(link.path) ? `2px solid ${colors.cyan}` : '2px solid transparent',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive(link.path)) {
                      e.target.style.color = colors.orange;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive(link.path)) {
                      e.target.style.color = '#6c757d';
                    }
                  }}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Donate Button */}
          <Link
            to="/donate"
            className="btn rounded-pill px-4 py-2 fw-semibold"
            onClick={() => setIsMobileMenuOpen(false)}
            style={{
              backgroundColor: colors.green,
              color: colors.white,
              border: 'none',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = colors.darkGreen;
              e.target.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = colors.green;
              e.target.style.transform = 'scale(1)';
            }}
          >
            ❤️ Donate Now
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;