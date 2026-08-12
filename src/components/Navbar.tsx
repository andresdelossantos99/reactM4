import React, { useState } from 'react';
import reactLogo from '../assets/react.svg';
import viteLogo from '../assets/vite.svg';
import { ThemeToggle } from './ThemeToggle';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar-header">
      <nav className="navbar-container" aria-label="Navegación principal">
        {/* Brand Logo & Name */}
        <a href="#center" className="navbar-brand" onClick={closeMobileMenu}>
          <div className="brand-logo-stack">
            <img src={viteLogo} className="brand-icon vite" alt="Vite" width="24" height="24" />
            <img src={reactLogo} className="brand-icon react" alt="React" width="24" height="24" />
          </div>
          <span className="brand-title">
            Vite <span className="brand-plus">+</span> React
          </span>
          <span className="brand-badge">v19</span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="navbar-desktop-links">
          <a href="#center" className="nav-link">
            Inicio
          </a>
          <a href="#docs" className="nav-link">
            Documentación
          </a>
          <a href="#social" className="nav-link">
            Comunidad
          </a>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>

        {/* Mobile Controls (Theme Toggle + Hamburger Button) */}
        <div className="navbar-mobile-controls">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          
          <button
            type="button"
            className="hamburger-btn"
            onClick={toggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú de navegación'}
            aria-controls="mobile-menu-drawer"
          >
            <svg
              className="hamburger-icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                /* Close Icon X */
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                /* Hamburger Menu Icon */
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div id="mobile-menu-drawer" className="mobile-drawer" role="dialog" aria-modal="true">
          <div className="mobile-drawer-links">
            <a href="#center" className="mobile-nav-link" onClick={closeMobileMenu}>
              <svg className="mobile-link-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              Inicio
            </a>
            <a href="#docs" className="mobile-nav-link" onClick={closeMobileMenu}>
              <svg className="mobile-link-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-0.5-5H20"/></svg>
              Documentación
            </a>
            <a href="#social" className="mobile-nav-link" onClick={closeMobileMenu}>
              <svg className="mobile-link-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              Comunidad
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
