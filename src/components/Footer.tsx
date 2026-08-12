import React from 'react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-brand">
          <p className="footer-title">Vite + React Experience</p>
          <p className="footer-subtitle">
            Diseñado con estándares modernos de UI/UX, mobile-first y soporte de modo oscuro.
          </p>
        </div>

        <div className="footer-badges">
          <span className="tech-badge">React 19</span>
          <span className="tech-badge">Vite 8</span>
          <span className="tech-badge">TypeScript</span>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            © {new Date().getFullYear()} mi-primer-react. Todos los derechos reservados.
          </p>
          
          <button
            type="button"
            className="back-to-top-btn"
            onClick={scrollToTop}
            aria-label="Volver arriba"
            title="Volver arriba"
          >
            <span>Volver arriba</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="m18 15-6-6-6 6"/></svg>
          </button>
        </div>
      </div>
    </footer>
  );
};
