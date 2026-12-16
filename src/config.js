// Central configuration for AP Welding & Fabrication Works

export const SITE_CONFIG = {
  companyName: 'AP Welding & Fabrication Works',
  companyShort: 'AP WELDING',
  locationShort: 'Melur, Madurai, Tamil Nadu',
  phoneRaw: '+919787274608',
  phoneDisplay: '+91 9787274608',
  whatsappNumber: '919787274608',
  whatsappDefaultMsg:
    'Hello AP Welding & Fabrication Works, I would like to request a quotation for welding/fabrication work.',
  instagramUrl: 'https://www.instagram.com/manikandan608621?gwpx=MW5iN2drMmx4ZjQwNw==',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Melur+Madurai+Tamil+Nadu',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=10.0308,78.3396&z=13&output=embed',

  // Paste your deployed Google Apps Script Web App URL here (see google-apps-script.js)
  googleSheetsWebAppUrl: 'https://script.google.com/macros/s/AKfycbxn2z9ZksLu14HElHahXcRNgisto2LqgTquBRbnkPab6OmkPTgUA0HvuFVN9TNeQUTvZg/exec',

  developerName: 'Gitspire Technologies',
  developerUrl: 'https://gitspire.in',
};

export function getWhatsAppUrl(customMessage) {
  const msg = encodeURIComponent(customMessage || SITE_CONFIG.whatsappDefaultMsg);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`;
}
