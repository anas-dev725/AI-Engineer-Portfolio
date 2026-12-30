import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import { CaseStudyPage } from './components/CaseStudyPage';
import { AnasAiChatbot } from './components/AnasAiChatbot';

const HomeView: React.FC<{ darkMode: boolean; toggleTheme: () => void }> = ({ darkMode, toggleTheme }) => (
  <>
    <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
    <main>
      <Hero />
      <Projects />
      <Experience />
      <About />
      <Skills />
      <Contact />
    </main>
    <Footer />
  </>
);

function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('portfolio_theme');
      if (saved === 'light') return false;
      if (saved === 'dark') return true;
    } catch {
      // ignore storage errors
    }
    return false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio_theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <HashRouter>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <CustomCursor />
        <Routes>
          <Route path="/" element={<HomeView darkMode={darkMode} toggleTheme={toggleTheme} />} />
          <Route
            path="/project/:slug"
            element={<CaseStudyPage darkMode={darkMode} toggleTheme={toggleTheme} />}
          />
        </Routes>
        <AnasAiChatbot />
      </div>
    </HashRouter>
  );
}

export default App;
