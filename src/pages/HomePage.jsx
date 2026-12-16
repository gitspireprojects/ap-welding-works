import React, { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import ProcessSection from '../components/ProcessSection';
import SliderShowcase from '../components/SliderShowcase';
import ServicesZigZag from '../components/ServicesZigZag';
import InteractiveGallery from '../components/InteractiveGallery';
import ServiceAreas from '../components/ServiceAreas';
import ContactSection from '../components/ContactSection';

export default function HomePage({ lang, theme, t }) {
  const [preselectedService, setPreselectedService] = useState('');

  useEffect(() => {
    document.title =
      'AP Welding & Fabrication Works | Best Welding Works in Melur, Madurai & Tamil Nadu';
  }, []);

  return (
    <main>
      <Hero t={t} theme={theme} />
      <ProcessSection t={t} />
      <SliderShowcase lang={lang} t={t} />
      <ServicesZigZag t={t} onSelectService={setPreselectedService} />
      <InteractiveGallery lang={lang} t={t} />
      <ServiceAreas lang={lang} t={t} />
      <ContactSection t={t} preselectedService={preselectedService} sourcePage="/" />
    </main>
  );
}
