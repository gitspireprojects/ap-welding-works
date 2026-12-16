import React from 'react';
import { BlueprintIcon } from './BlueprintIcons';

const ICON_KEYS = ['blueprint', 'cutting', 'welding', 'erection'];

export default function ProcessSection({ t }) {
  return (
    <section id="process" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">{t.process.eyebrow}</span>
          <h2 className="section-title">{t.process.title}</h2>
        </div>

        <div className="process-grid">
          {t.process.steps.map((step, idx) => (
            <div className="process-card" key={step.num}>
              <div className="process-icon-box">
                <BlueprintIcon type={ICON_KEYS[idx]} />
              </div>
              <div className="process-num">{step.num}</div>
              <h3 className="process-title">{step.title}</h3>
              <p className="process-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
