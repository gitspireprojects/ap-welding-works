import React, { useEffect, useState } from 'react';
import { Phone, MessageCircle, MapPin, Send, ExternalLink } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config';
import { WeldingSuccessAnimation, InstagramIcon } from './BlueprintIcons';

export default function ContactSection({ t, preselectedService, defaultLocation = '', sourcePage = '/' }) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [mobileError, setMobileError] = useState('');
  const [location, setLocation] = useState(defaultLocation);
  const [serviceType, setServiceType] = useState(t.contact.servicesOptions[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setServiceType(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (defaultLocation) {
      setLocation(defaultLocation);
    }
  }, [defaultLocation]);

  const handleMobileChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
    setMobile(digitsOnly);
    if (mobileError && digitsOnly.length === 10) {
      setMobileError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !location.trim()) return;
    if (mobile.length !== 10) {
      setMobileError(t.contact.mobileError);
      return;
    }
    setMobileError('');

    setSubmitting(true);
    const payload = {
      name: name.trim(),
      mobile: mobile.trim(),
      location: location.trim(),
      serviceType,
      message: message.trim(),
      sourcePage,
    };

    try {
      if (SITE_CONFIG.googleSheetsWebAppUrl) {
        await fetch(SITE_CONFIG.googleSheetsWebAppUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
      } else {
        // Helpful log until Google Apps Script Web App URL is pasted in src/config.js
        console.info('[AP Welding Lead Preview — paste Google Apps Script URL in src/config.js]:', payload);
      }

      setShowSuccess(true);
      setName('');
      setMobile('');
      setLocation(defaultLocation || '');
      setMessage('');
    } catch (err) {
      console.error('Lead submission error:', err);
      setShowSuccess(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">{t.contact.eyebrow}</span>
          <h2 className="section-title">{t.contact.title}</h2>
          <p className="section-subtitle">{t.contact.subtitle}</p>
        </div>

        <div className="contact-grid">
          {/* Contact Form Card */}
          <div className="contact-card">
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="lead-name">{t.contact.nameLabel} *</label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    className="form-input"
                    placeholder={t.contact.namePlaceholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="lead-mobile">{t.contact.mobileLabel} *</label>
                  <input
                    id="lead-mobile"
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    required
                    className="form-input"
                    placeholder={t.contact.mobilePlaceholder}
                    value={mobile}
                    onChange={handleMobileChange}
                  />
                  {mobileError && (
                    <span style={{ color: '#f87171', fontSize: '0.78rem' }}>{mobileError}</span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="lead-location">{t.contact.locationLabel} *</label>
                  <input
                    id="lead-location"
                    type="text"
                    required
                    className="form-input"
                    placeholder={t.contact.locationPlaceholder}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="lead-service">{t.contact.serviceLabel}</label>
                  <select
                    id="lead-service"
                    className="form-select"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                  >
                    {t.contact.servicesOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group full">
                  <label className="form-label" htmlFor="lead-message">{t.contact.messageLabel}</label>
                  <textarea
                    id="lead-message"
                    rows={3}
                    className="form-textarea"
                    placeholder={t.contact.messagePlaceholder}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={submitting}>
                <Send size={17} />
                <span>{submitting ? t.contact.submittingBtn : t.contact.submitBtn}</span>
              </button>
            </form>

            <div className="quick-actions-bar">
              <div className="quick-actions-label">{t.contact.quickActionsTitle}</div>
              <div className="quick-actions-row">
                <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="btn-secondary">
                  <Phone size={16} color="#edd078" />
                  <span>{t.contact.callBtn}</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageCircle size={16} />
                  <span>{t.contact.whatsappBtn}</span>
                </a>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-instagram"
                >
                  <InstagramIcon size={16} />
                  <span>{t.contact.instagramBtn}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Melur, Madurai Google Map Card */}
          <div className="map-card">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#edd078', fontWeight: 700, marginBottom: 4 }}>
                <MapPin size={18} />
                <span>{t.contact.mapTitle}</span>
              </div>
              <p style={{ fontSize: '0.88rem', color: '#a4adb9' }}>{t.contact.mapSubtitle}</p>
            </div>

            <div className="map-frame-wrap">
              <iframe
                title="AP Welding & Fabrication Works Melur Madurai Map"
                src={SITE_CONFIG.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ justifyContent: 'center' }}
            >
              <span>{t.contact.openMaps}</span>
              <ExternalLink size={15} color="#edd078" />
            </a>
          </div>
        </div>
      </div>

      {/* Welding-Spark Lottie-like Success Modal */}
      {showSuccess && (
        <div className="modal-backdrop" onClick={() => setShowSuccess(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <WeldingSuccessAnimation />
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', marginBottom: 8, color: '#edd078' }}>
              {t.contact.successTitle}
            </h3>
            <p style={{ color: '#a4adb9', fontSize: '0.94rem', marginBottom: 22 }}>
              {t.contact.successDesc}
            </p>
            <button
              type="button"
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => setShowSuccess(false)}
            >
              {t.contact.successClose}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
