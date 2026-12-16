import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { SEO_PAGES } from '../data/seoPages';

export default function ServiceAreas({ lang, t }) {
  return (
    <section id="areas" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">{t.areas.eyebrow}</span>
          <h2 className="section-title">{t.areas.title}</h2>
          <p className="section-subtitle">{t.areas.subtitle}</p>
        </div>

        <div className="areas-grid">
          {SEO_PAGES.map((page) => (
            <Link key={page.slug} to={page.path} className="area-card">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#d4af37', fontSize: '0.75rem', fontWeight: 700, marginBottom: 8 }}>
                  <MapPin size={14} />
                  <span>{lang === 'ta' ? page.badgeTa : page.badgeEn}</span>
                </div>
                <h3 className="area-card-title">
                  {lang === 'ta' ? page.h1Ta : page.h1En}
                </h3>
              </div>

              <span className="area-card-link">
                <span>{lang === 'ta' ? 'விவரம் பார்க்க' : 'Explore Page'}</span>
                <ArrowUpRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
