import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { BlueprintIcon } from './BlueprintIcons';

const SERVICE_IMAGES = {
  'gate-grill': '/images/gallery-gate-1.jpg',
  'shed-truss': '/images/sliders/slide-5.jpg',
  staircase: '/images/gallery-staircase-1.jpg',
  'industrial-welding': '/images/sliders/slide-2.jpg',
};

const SERVICE_TO_OPTION_INDEX = {
  'gate-grill': 1,
  'shed-truss': 3,
  staircase: 4,
  'industrial-welding': 5,
};

export default function ServicesZigZag({ t, onSelectService }) {
  return (
    <section id="services" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">{t.services.eyebrow}</span>
          <h2 className="section-title">{t.services.title}</h2>
          <p className="section-subtitle">{t.services.subtitle}</p>
        </div>

        <div className="zigzag-list">
          {t.services.items.map((item, idx) => (
            <div key={item.id} className={`zigzag-row ${idx % 2 === 1 ? 'reverse' : ''}`}>
              <div className="zigzag-media">
                <img src={SERVICE_IMAGES[item.id]} alt={item.title} loading="lazy" />
                <div className="zigzag-lottie-badge" aria-hidden="true">
                  <BlueprintIcon type={item.id} />
                </div>
              </div>

              <div className="zigzag-content">
                <span className="zigzag-tag">{item.tag}</span>
                <h3 className="zigzag-title">{item.title}</h3>
                <p className="zigzag-desc">{item.desc}</p>
                <ul className="zigzag-points">
                  {item.points.map((pt, i) => (
                    <li key={i}>
                      <CheckCircle2 size={17} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    const optIdx = SERVICE_TO_OPTION_INDEX[item.id] ?? 0;
                    onSelectService?.(t.contact.servicesOptions[optIdx]);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>{t.services.enquireBtn}</span>
                  <ArrowRight size={16} color="#edd078" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
