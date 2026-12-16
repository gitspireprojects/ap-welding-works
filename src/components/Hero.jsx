import React from 'react';
import { Phone, MessageCircle, ArrowRight, Sparkles, Award, Clock } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config';

const STAT_ICONS = [Award, Clock];

export default function Hero({ t, theme = 'dark' }) {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="hero-section">
      <div className="hero-glow" />
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="hero-badge">
              <Sparkles size={14} />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="hero-title">
              {t.hero.titleLine1} <br />
              <span className="accent">{t.hero.titleLine2}</span>
            </h1>

            {/* Catchy Tamil Hook always featured on landing */}
            <div className="tamil-hook-banner">
              <span>{t.hero.tamilHook}</span>
            </div>

            <p className="hero-subtitle">{t.hero.subtitle}</p>

            <div className="hero-cta-row">
              <button type="button" className="btn-primary" onClick={scrollToContact}>
                <span>{t.hero.ctaQuote}</span>
                <ArrowRight size={17} />
              </button>

              <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="btn-secondary">
                <Phone size={17} color="var(--gold)" />
                <span>{t.hero.ctaCall}</span>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle size={17} />
                <span>{t.hero.ctaWhatsapp}</span>
              </a>
            </div>

            <div className="hero-stats-neat">
              {t.hero.stats.map((st, i) => {
                const IconComp = STAT_ICONS[i % STAT_ICONS.length];
                return (
                  <div className="stat-pill-card" key={i}>
                    <div className="stat-icon-ring">
                      <IconComp size={20} />
                    </div>
                    <div>
                      <div className="stat-value">{st.value}</div>
                      <div className="stat-label">{st.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Seamless Lottie-like Blended Hero Clip */}
          <div className="hero-lottie-stage">
            <div className="hero-lottie-blend-wrap">
              <video
                key={theme}
                className="hero-lottie-video"
                src={theme === 'light' ? '/media/hero_clip_light_2.mp4' : '/media/hero_clip.mp4'}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-label="Precision welding and steel fabrication animation"
              />
            </div>
            <div className="hero-lottie-caption">
              <span className="pulse-dot" />
              <span>{t.hero.lottieCaption}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
