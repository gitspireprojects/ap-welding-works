import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';

export default function InteractiveGallery({ lang, t }) {
  const [filter, setFilter] = useState('all');

  const outerRef = useRef(null);
  const trackRef = useRef(null);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const fractionalScrollRef = useRef(0);

  const filteredItems = useMemo(() => {
    if (filter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  // Triplicate items for seamless infinite horizontal loop
  const displayItems = useMemo(() => {
    if (filteredItems.length === 0) return [];
    return [...filteredItems, ...filteredItems, ...filteredItems];
  }, [filteredItems]);

  useEffect(() => {
    if (outerRef.current) {
      outerRef.current.scrollLeft = 0;
      fractionalScrollRef.current = 0;
    }
  }, [filter]);

  useEffect(() => {
    let rafId;
    const speed = 0.7;

    const step = () => {
      const outer = outerRef.current;
      const track = trackRef.current;
      if (outer && track && !isPausedRef.current && !isDraggingRef.current) {
        const singleSetWidth = track.scrollWidth / 3;
        if (singleSetWidth > 0) {
          fractionalScrollRef.current += speed;
          if (fractionalScrollRef.current >= 1) {
            const px = Math.floor(fractionalScrollRef.current);
            fractionalScrollRef.current -= px;
            outer.scrollLeft += px;
          }
          if (outer.scrollLeft >= singleSetWidth * 2) {
            outer.scrollLeft -= singleSetWidth;
          }
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [displayItems]);

  const handleMouseDown = (e) => {
    if (!outerRef.current) return;
    isDraggingRef.current = true;
    isPausedRef.current = true;
    startXRef.current = e.pageX;
    startScrollLeftRef.current = outerRef.current.scrollLeft;
  };

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current || !outerRef.current || !trackRef.current) return;
    e.preventDefault();
    const dx = e.pageX - startXRef.current;
    outerRef.current.scrollLeft = startScrollLeftRef.current - dx;

    const singleSetWidth = trackRef.current.scrollWidth / 3;
    if (singleSetWidth > 0) {
      if (outerRef.current.scrollLeft <= 0) {
        outerRef.current.scrollLeft += singleSetWidth;
        startScrollLeftRef.current += singleSetWidth;
      } else if (outerRef.current.scrollLeft >= singleSetWidth * 2) {
        outerRef.current.scrollLeft -= singleSetWidth;
        startScrollLeftRef.current -= singleSetWidth;
      }
    }
  };

  const stopMouseDrag = () => {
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
      </div>

      <div
        ref={outerRef}
        className="gallery-track-outer"
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') isPausedRef.current = true;
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') {
            isDraggingRef.current = false;
            isPausedRef.current = false;
          }
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopMouseDrag}
        onTouchStart={() => {
          isPausedRef.current = true;
        }}
        onTouchEnd={() => {
          isPausedRef.current = false;
        }}
        onTouchCancel={() => {
          isPausedRef.current = false;
        }}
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
                  <MapPin size={14} color="var(--gold)" />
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
