import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config';
import { SEO_PAGES } from '../data/seoPages';
import { InstagramIcon } from './BlueprintIcons';

export default function Footer({ lang, t }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <img src="/images/logo.png" alt={SITE_CONFIG.companyName} style={{ height: 42 }} />
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.15rem', letterSpacing: '0.05em' }}>
                  {t.footer.companyTitle}
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--gold)', letterSpacing: '0.08em' }}>
                  {t.footer.locationLine}
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.88rem', color: '#a4adb9', maxWidth: 340 }}>
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <div className="footer-heading">{t.footer.quickLinks}</div>
            <ul className="footer-links">
              <li><a href="/#top">{t.nav.home}</a></li>
              <li><a href="/#process">{t.nav.process}</a></li>
              <li><a href="/#services">{t.nav.services}</a></li>
              <li><a href="/#gallery">{t.nav.works}</a></li>
              <li><a href="/#contact">{t.nav.contact}</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">{t.footer.serviceAreas}</div>
            <ul className="footer-links">
              {SEO_PAGES.map((p) => (
                <li key={p.slug}>
                  <Link to={p.path}>{lang === 'ta' ? p.h1Ta : p.h1En}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-heading">{t.footer.connect}</div>
            <ul className="footer-links">
              <li>
                <a href={`tel:${SITE_CONFIG.phoneRaw}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Phone size={15} color="#d4af37" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <MessageCircle size={15} color="#22c55e" />
                  <span>{t.footer.whatsappChat}</span>
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <InstagramIcon size={15} color="#e1306c" />
                  <span>{t.footer.instagram}</span>
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.googleMapsUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <MapPin size={15} color="var(--gold)" />
                  <span>{t.footer.melurMadurai}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            © {year} {SITE_CONFIG.companyName}. {t.footer.rights}
          </div>
          <div>
            {t.footer.developedBy}{' '}
            <a
              href={SITE_CONFIG.developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gitspire-link"
            >
              {SITE_CONFIG.developerName}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
