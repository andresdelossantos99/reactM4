import React from 'react';

export const SocialLinks: React.FC = () => {
  const socialItems = [
    {
      name: 'GitHub',
      url: 'https://github.com/vitejs/vite',
      iconId: 'github-icon',
      description: 'Código fuente y contribuciones',
    },
    {
      name: 'Discord',
      url: 'https://chat.vite.dev/',
      iconId: 'discord-icon',
      description: 'Comunidad y soporte en vivo',
    },
    {
      name: 'X.com',
      url: 'https://x.com/vite_js',
      iconId: 'x-icon',
      description: 'Novedades y actualizaciones',
    },
    {
      name: 'Bluesky',
      url: 'https://bsky.app/profile/vite.dev',
      iconId: 'bluesky-icon',
      description: 'Red social descentralizada',
    },
  ];

  return (
    <div id="social" className="social-section glass-panel">
      <div className="section-header">
        <div className="section-icon-wrapper">
          <svg className="icon section-icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
        </div>
        <div>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
        </div>
      </div>

      <ul className="social-grid">
        {socialItems.map((item) => (
          <li key={item.name}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-card"
            >
              <div className="social-icon-box">
                <svg className="button-icon social-svg" role="presentation" aria-hidden="true">
                  <use href={`/icons.svg#${item.iconId}`}></use>
                </svg>
              </div>
              <div className="social-info">
                <span className="social-name">{item.name}</span>
                <span className="social-desc">{item.description}</span>
              </div>
              <svg className="arrow-small" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
