import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDER_ITEMS } from '../data/gallery';

export default function SliderShowcase({ lang, t }) {
  const [active, setActive] = useState(0);
  const timerRef = useRef(null);

  const startAutoSlide = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDER_ITEMS.length);
    }, 4000);
  };

  useEffect(() => {
    startAutoSlide();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const goPrev = () => {
    setActive((prev) => (prev - 1 + HERO_SLIDER_ITEMS.length) % HERO_SLIDER_ITEMS.length);
    startAutoSlide();
  };

  const goNext = () => {
    setActive((prev) => (prev + 1) % HERO_SLIDER_ITEMS.length);
    startAutoSlide();
  };

  const goTo = (idx) => {
    setActive(idx);
    startAutoSlide();
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">{t.sliders.eyebrow}</span>
          <h2 className="section-title">{t.sliders.title}</h2>
          <p className="section-subtitle">{t.sliders.subtitle}</p>
        </div>

        <div className="slider-showcase">
          <div className="slider-viewport">
            {HERO_SLIDER_ITEMS.map((slide, idx) => (
              <div
                key={slide.id}
                className={`slider-slide ${idx === active ? 'active' : ''}`}
              >
                <img src={slide.image} alt={lang === 'ta' ? slide.titleTa : slide.titleEn} />
                <div className="slider-overlay">
                  <div className="slider-info">
                    <span className="slider-badge">
                      {lang === 'ta' ? slide.badgeTa : slide.badgeEn}
                    </span>
                    <h3 className="slider-title">
                      {lang === 'ta' ? slide.titleTa : slide.titleEn}
                    </h3>
                    <p className="slider-desc">
                      {lang === 'ta' ? slide.descTa : slide.descEn}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="slider-dots">
            {HERO_SLIDER_ITEMS.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                className={`slider-dot ${idx === active ? 'active' : ''}`}
                onClick={() => goTo(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="slider-controls">
            <button type="button" className="slider-nav-btn" onClick={goPrev} aria-label="Previous slide">
              <ChevronLeft size={20} />
            </button>
            <button type="button" className="slider-nav-btn" onClick={goNext} aria-label="Next slide">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
