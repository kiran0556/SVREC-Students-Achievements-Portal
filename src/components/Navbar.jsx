import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Award } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/achievements', label: 'Achievements' },
    { path: '/certifications', label: 'Certifications' },
    { path: '/coding-ranks', label: 'Coding Ranks' },
    { path: '/placements', label: 'Placements' },
    { path: '/internships', label: 'Internships' },
    { path: '/leaderboard', label: 'Leaderboard' },
    { path: '/gallery', label: 'Gallery' },
    /*{ path: '/students', label: 'Students' }*/
  ];

  const isActive = (path) => location.pathname === path;

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Premium Logo */}
        <Link to="/" className="navbar-logo">
          <div className="logo-icon-wrapper">
            <Award size={28} strokeWidth={2.5} />
          </div>
          <div className="logo-text-wrapper">
            <span className="logo-text-primary">SVREC</span>
            <span className="logo-text-secondary">Achievements</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.path} className="nav-item">
              <Link
                to={link.path}
                className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
              >
                {link.label}
                {isActive(link.path) && <span className="nav-active-indicator" />}
              </Link>
            </li>
          ))}
        </ul>

        {/* Profile CTA */}
        <Link to="/students" className="nav-profile-btn">
          Students
        </Link>

        {/* Mobile Menu Toggle */}
        <button 
          className="mobile-menu-toggle"
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <>
          <div className="mobile-menu-overlay" onClick={toggleMobileMenu} />
          <div className="mobile-menu">
            <ul className="mobile-nav-links">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`mobile-nav-link ${isActive(link.path) ? 'active' : ''}`}
                    onClick={toggleMobileMenu}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/students"
                  className="mobile-nav-link mobile-profile-link nav-profile-btn"
                  onClick={toggleMobileMenu}
                >
                  Students
                </Link>
              </li>
            </ul>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;
