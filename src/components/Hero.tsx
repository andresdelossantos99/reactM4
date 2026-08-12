import React, { useState } from 'react';
import reactLogo from '../assets/react.svg';
import viteLogo from '../assets/vite.svg';
import heroImg from '../assets/hero.png';

interface HeroProps {
  count: number;
  setCount: React.Dispatch<React.SetStateAction<number>>;
}

export const Hero: React.FC<HeroProps> = ({ count, setCount }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('src/App.tsx');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="center" className="hero-section" aria-labelledby="hero-title">
      {/* Background Ambient Glow Effects */}
      <div className="ambient-glow glow-1" aria-hidden="true"></div>
      <div className="ambient-glow glow-2" aria-hidden="true"></div>

      {/* Hero Visual Composition */}
      <div className="hero-visual-container">
        <div className="hero-visual-card">
          <img
            src={heroImg}
            className="base-illustration"
            width="170"
            height="179"
            alt="Plataforma de desarrollo base Vite React"
          />
          <img
            src={reactLogo}
            className="floating-logo react-logo"
            alt="React logo con animación giratoria suave"
          />
          <img
            src={viteLogo}
            className="floating-logo vite-logo"
            alt="Vite logo con destello de velocidad"
          />
        </div>
      </div>

      {/* Hero Content */}
      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot"></span>
          <span>Fast Refresh HMR Activo</span>
        </div>

        <h1 id="hero-title" className="hero-title gradient-text">
          Get started
        </h1>

        <p className="hero-description">
          Edita <code>src/App.tsx</code> y guarda para probar <code>HMR</code> en tiempo real.
        </p>

        {/* Code Snippet Box with Copy Button */}
        <div className="code-box">
          <div className="code-box-header">
            <span className="code-dot red"></span>
            <span className="code-dot yellow"></span>
            <span className="code-dot green"></span>
            <span className="code-filename">src/App.tsx</span>
          </div>
          <div className="code-box-content">
            <code>npm run dev</code>
            <button
              type="button"
              className="copy-btn"
              onClick={handleCopy}
              title="Copiar ruta del archivo"
              aria-label="Copiar ruta del archivo"
            >
              {copied ? (
                <span className="copied-text">¡Copiado!</span>
              ) : (
                <svg className="copy-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              )}
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="hero-actions">
          <button
            type="button"
            className="counter-btn primary-btn"
            onClick={() => setCount((c) => c + 1)}
            aria-label={`Incrementar contador. Valor actual: ${count}`}
          >
            <span className="btn-sparkle">✨</span>
            <span>Count is {count}</span>
            <span className="count-pill">{count}</span>
          </button>

          <a href="#docs" className="secondary-btn">
            Explorar Docs
            <svg className="arrow-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
        </div>
      </div>
    </section>
  );
};
