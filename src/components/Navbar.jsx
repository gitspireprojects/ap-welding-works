import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Phone, Menu, X, Sun, Moon } from 'lucide-react';
import { SITE_CONFIG } from '../config';

export default function Navbar({ lang, setLang, theme, setTheme, t }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSectionLink = (e, hashId) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className={`navbar-outer ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <Link
            to="/"
            className="brand-link"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <img src="/images/logo.png" alt={SITE_CONFIG.companyName} className="brand-logo" />
            <div className="brand-text">
              <span className="brand-name">{t.nav.brandTitle}</span>
              <span className="brand-sub">{t.nav.brandSub}</span>
            </div>
          </Link>

          <ul className="nav-links">
            <li>
              <a href="#top" onClick={(e) => handleSectionLink(e, 'top')}>
                {t.nav.home}
              </a>
            </li>
            <li>
              <a href="#process" onClick={(e) => handleSectionLink(e, 'process')}>
                {t.nav.process}
              </a>
            </li>
            <li>
              <a href="#services" onClick={(e) => handleSectionLink(e, 'services')}>
                {t.nav.services}
              </a>
            </li>
            <li>
              <a href="#gallery" onClick={(e) => handleSectionLink(e, 'gallery')}>
                {t.nav.works}
              </a>
            </li>
            <li>
              <a href="#areas" onClick={(e) => handleSectionLink(e, 'areas')}>
                {t.nav.areas}
              </a>
            </li>
            <li>
              <a href="#contact" onClick={(e) => handleSectionLink(e, 'contact')}>
                {t.nav.contact}
              </a>
            </li>
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle light or dark theme"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <div className="lang-toggle" role="group" aria-label="Language switcher">
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => setLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === 'ta' ? 'active' : ''}`}
                onClick={() => setLang('ta')}
              >
                தமிழ்
              </button>
            </div>

            <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="btn-call-nav">
              <Phone size={14} />
              <span>{t.nav.callNow}</span>
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer">
          <a href="#top" onClick={(e) => handleSectionLink(e, 'top')}>{t.nav.home}</a>
          <a href="#process" onClick={(e) => handleSectionLink(e, 'process')}>{t.nav.process}</a>
          <a href="#services" onClick={(e) => handleSectionLink(e, 'services')}>{t.nav.services}</a>
          <a href="#gallery" onClick={(e) => handleSectionLink(e, 'gallery')}>{t.nav.works}</a>
          <a href="#areas" onClick={(e) => handleSectionLink(e, 'areas')}>{t.nav.areas}</a>
          <a href="#contact" onClick={(e) => handleSectionLink(e, 'contact')}>{t.nav.contact}</a>
          <a href={`tel:${SITE_CONFIG.phoneRaw}`} style={{ color: 'var(--gold)', borderBottom: 'none' }}>
            {t.nav.callNow}: {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      )}
    </>
  );
}
