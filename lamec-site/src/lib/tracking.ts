/**
 * Suivi des conversions Google Ads / GA4 via Google Tag Manager.
 * Le code ne fait QUE pousser des événements dans le dataLayer ; GTM décide quoi en faire.
 */
declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const CONSENT_KEY = 'lamec-consent';
const ATTR_KEY = 'lamec-attribution';

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

/** Met à jour le Consent Mode v2 de Google. */
export function applyConsent(granted: boolean) {
  const v = granted ? 'granted' : 'denied';
  window.gtag?.('consent', 'update', {
    ad_storage: v,
    ad_user_data: v,
    ad_personalization: v,
    analytics_storage: v,
  });
}

export function getStoredConsent(): 'granted' | 'denied' | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

export function storeConsent(v: 'granted' | 'denied') {
  try {
    localStorage.setItem(CONSENT_KEY, v);
  } catch {
    /* navigation privée : on ignore */
  }
  applyConsent(v === 'granted');
}

/** Conserve gclid / UTM pour les joindre à la demande (utile pour l'import de conversions hors ligne). */
export function captureAttribution() {
  try {
    const p = new URLSearchParams(window.location.search);
    const keys = ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
    const found: Record<string, string> = {};
    keys.forEach((k) => {
      const v = p.get(k);
      if (v) found[k] = v;
    });
    if (Object.keys(found).length) {
      sessionStorage.setItem(ATTR_KEY, JSON.stringify({ ...found, landing_page: window.location.pathname }));
    }
  } catch {
    /* ignore */
  }
}

export function getAttribution(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(ATTR_KEY) || '{}');
  } catch {
    return {};
  }
}

/** Détecte les clics sur téléphone / WhatsApp / e-mail dans toute la page (un seul écouteur). */
export function initClickTracking() {
  const handler = (e: MouseEvent) => {
    const a = (e.target as HTMLElement | null)?.closest?.('a');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    const place = a.closest('.lamec-mobilebar') ? 'barre_mobile' : a.closest('.section_footer') ? 'footer' : 'page';
    if (href.startsWith('tel:')) track('click_phone', { link_location: place });
    else if (href.includes('wa.me/')) track('click_whatsapp', { link_location: place });
    else if (href.startsWith('mailto:')) track('click_email', { link_location: place });
    else if (a.id === 's-devis') track('simulator_to_devis');
  };
  document.addEventListener('click', handler);
  return () => document.removeEventListener('click', handler);
}
