import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { TRANSLATIONS } from './data/translations';
import { SEO_PAGES } from './data/seoPages';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import SeoLandingPage from './pages/SeoLandingPage';

export default function App() {
  const [lang, setLang] = useState('en');
  const [theme, setTheme] = useState('dark');
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <Navbar lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} t={t} />
      <Routes>
        <Route path="/" element={<HomePage lang={lang} theme={theme} t={t} />} />
        {SEO_PAGES.map((page) => (
          <Route
            key={page.slug}
            path={page.path}
            element={<SeoLandingPage page={page} lang={lang} t={t} />}
          />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer lang={lang} t={t} />
    </BrowserRouter>
  );
}
