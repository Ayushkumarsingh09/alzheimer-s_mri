/**
 * Google Consent Mode v2 preparation and consent state management.
 */

export const CONSENT_KEY = 'cookie_consent';
export const CONSENT_UPDATED_KEY = 'cookie_consent_updated';

export const CONSENT_CATEGORIES = {
  necessary: true,
  analytics: false,
  advertising: false,
};

/** Initialize gtag consent defaults (denied until user accepts). */
export function initConsentMode() {
  window.dataLayer = window.dataLayer || [];
  function gtag(...args) {
    window.dataLayer.push(args);
  }
  window.gtag = window.gtag || gtag;

  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500,
  });

  gtag('set', 'ads_data_redaction', true);
}

export function updateConsentMode(granted) {
  if (typeof window.gtag !== 'function') return;

  window.gtag('consent', 'update', {
    ad_storage: granted ? 'granted' : 'denied',
    ad_user_data: granted ? 'granted' : 'denied',
    ad_personalization: granted ? 'granted' : 'denied',
    analytics_storage: granted ? 'granted' : 'denied',
  });
}

export function getStoredConsent() {
  return localStorage.getItem(CONSENT_KEY);
}

export function setStoredConsent(value) {
  localStorage.setItem(CONSENT_KEY, value);
  localStorage.setItem(CONSENT_UPDATED_KEY, new Date().toISOString());
  updateConsentMode(value === 'accepted');
}

/** Load AdSense script only after consent (replace pub ID after approval). */
export function loadAdSenseIfConsented() {
  const consent = getStoredConsent();
  if (consent !== 'accepted') return;

  const ADSENSE_CLIENT = import.meta.env.VITE_ADSENSE_CLIENT;
  if (!ADSENSE_CLIENT) return;

  if (document.querySelector(`script[src*="adsbygoogle"]`)) return;

  const script = document.createElement('script');
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
  document.head.appendChild(script);
}
