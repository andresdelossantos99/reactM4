import { useState } from 'react';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DocCards } from './components/DocCards';
import { SocialLinks } from './components/SocialLinks';
import { Footer } from './components/Footer';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app-wrapper">
      {/* Responsive Glassmorphic Navbar */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Main Content Area */}
      <main className="main-content">
        {/* Hero Section */}
        <Hero count={count} setCount={setCount} />

        <div className="ticks-divider" aria-hidden="true"></div>

        {/* Documentation & Social Section */}
        <section id="next-steps" aria-label="Recursos y comunidad">
          <DocCards />
          <SocialLinks />
        </section>

        <div className="ticks-divider" aria-hidden="true"></div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
