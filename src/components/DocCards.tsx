import React from 'react';
import viteLogo from '../assets/vite.svg';
import reactLogo from '../assets/react.svg';

export const DocCards: React.FC = () => {
  return (
    <div id="docs" className="doc-section glass-panel">
      <div className="section-header">
        <div className="section-icon-wrapper">
          <svg className="icon section-icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
        </div>
        <div>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
        </div>
      </div>

      <ul className="doc-grid">
        <li>
          <a
            href="https://vite.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="doc-card"
          >
            <div className="card-logo-container vite-bg">
              <img className="logo" src={viteLogo} alt="" width="28" height="28" />
            </div>
            <div className="card-info">
              <span className="card-title">Explore Vite</span>
              <span className="card-subtitle">Documentación oficial de Vite.dev</span>
            </div>
            <svg className="external-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
        </li>

        <li>
          <a
            href="https://react.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="doc-card"
          >
            <div className="card-logo-container react-bg">
              <img className="button-icon" src={reactLogo} alt="" width="28" height="28" />
            </div>
            <div className="card-info">
              <span className="card-title">Learn more</span>
              <span className="card-subtitle">Documentación oficial de React.dev</span>
            </div>
            <svg className="external-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
        </li>
      </ul>
    </div>
  );
};
