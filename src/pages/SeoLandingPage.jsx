import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Phone, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config';
import ServicesZigZag from '../components/ServicesZigZag';
import InteractiveGallery from '../components/InteractiveGallery';
import ContactSection from '../components/ContactSection';

export default function SeoLandingPage({ page, lang, t }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = page.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', page.metaDesc);
  }, [page]);

  return (
    <main>
      <section className="hero-section" style={{ paddingBottom: 42 }}>
        <div className="hero-glow" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              color: '#d4af37',
              fontSize: '0.88rem',
              fontWeight: 600,
              marginBottom: 20,
            }}
          >
            <ArrowLeft size={16} />
            <span>{lang === 'ta' ? 'முகப்புக்குத் திரும்பு' : 'Back to Main Home'}</span>
          </Link>

          <div className="hero-badge" style={{ display: 'table' }}>
            {lang === 'ta' ? page.badgeTa : page.badgeEn}
          </div>

          <h1 className="hero-title" style={{ maxWidth: 840 }}>
            {lang === 'ta' ? page.h1Ta : page.h1En}
          </h1>

          <p className="hero-subtitle" style={{ maxWidth: 760 }}>
            {lang === 'ta' ? page.introTa : page.introEn}
          </p>

          <ul className="zigzag-points" style={{ marginBottom: 26 }}>
            {page.highlights.map((h, i) => (
              <li key={i}>
                <CheckCircle2 size={17} />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="hero-cta-row" style={{ marginBottom: 0 }}>
            <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="btn-primary">
              <Phone size={17} />
              <span>{t.hero.ctaCall}</span>
            </a>
            <a
              href={getWhatsAppUrl(`Hello AP Welding, I am enquiring from ${page.defaultLocation} page.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle size={17} />
              <span>{t.hero.ctaWhatsapp}</span>
            </a>
          </div>
        </div>
      </section>

      <InteractiveGallery lang={lang} t={t} />
      <ServicesZigZag t={t} />
      <ContactSection t={t} defaultLocation={page.defaultLocation} sourcePage={page.path} />
    </main>
  );
}
