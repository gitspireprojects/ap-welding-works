import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';

export default function InteractiveGallery({ lang, t }) {
  const [filter, setFilter] = useState('all');
  const [isPaused, setIsPaused] = useState(false);

  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startOffsetRef = useRef(0);

  const filteredItems = useMemo(() => {
    if (filter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  // Duplicate items so the marquee loops seamlessly
  const displayItems = useMemo(() => {
    if (filteredItems.length === 0) return [];
    return [...filteredItems, ...filteredItems, ...filteredItems];
  }, [filteredItems]);

  useEffect(() => {
    offsetRef.current = 0;
    if (trackRef.current) {
      trackRef.current.style.transform = 'translate3d(0px, 0, 0)';
    }
  }, [filter]);

  useEffect(() => {
    let rafId;
    const speed = 0.65; // smooth px per frame

    const step = () => {
      if (trackRef.current && !isPaused && !isDraggingRef.current) {
        const singleSetWidth = trackRef.current.scrollWidth / 3;
        if (singleSetWidth > 0) {
          offsetRef.current -= speed;
          if (Math.abs(offsetRef.current) >= singleSetWidth) {
            offsetRef.current += singleSetWidth;
          }
          trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, displayItems]);

  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    setIsPaused(true);
    startXRef.current = e.clientX;
    startOffsetRef.current = offsetRef.current;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const dx = e.clientX - startXRef.current;
    const singleSetWidth = trackRef.current.scrollWidth / 3;
    let next = startOffsetRef.current + dx;
    if (singleSetWidth > 0) {
      if (next > 0) next -= singleSetWidth;
      if (Math.abs(next) >= singleSetWidth) next += singleSetWidth;
    }
    offsetRef.current = next;
    trackRef.current.style.transform = `translate3d(${next}px, 0, 0)`;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <section id="gallery" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">{t.gallery.eyebrow}</span>
          <h2 className="section-title">{t.gallery.title}</h2>
        </div>

        <div className="gallery-filters">
          {Object.entries(t.gallery.filters).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`filter-pill ${filter === key ? 'active' : ''}`}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <p className="gallery-hint">{t.gallery.hint}</p>
      </div>

      <div
        className="gallery-track-outer"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          isDraggingRef.current = false;
          setIsPaused(false);
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={() => {
          handlePointerUp();
        }}
        onPointerCancel={handlePointerUp}
      >
        <div className="gallery-track" ref={trackRef}>
          {displayItems.map((item, idx) => (
            <article className="gallery-card" key={`${item.id}-${idx}`}>
              <div className="gallery-img-wrap">
                <img
                  src={item.image}
                  alt={lang === 'ta' ? item.titleTa : item.titleEn}
                  loading="lazy"
                  draggable={false}
                />
                <span className="gallery-tag">
                  {lang === 'ta' ? item.tagTa : item.tagEn}
                </span>
              </div>
              <div className="gallery-card-body">
                <h3 className="gallery-card-title">
                  {lang === 'ta' ? item.titleTa : item.titleEn}
                </h3>
                <div className="gallery-card-loc">
                  <MapPin size={14} color="#d4af37" />
                  <span>{lang === 'ta' ? item.locationTa : item.locationEn}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
