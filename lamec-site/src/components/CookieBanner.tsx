import { useEffect, useState } from 'react';
import { applyConsent, getStoredConsent, storeConsent, track } from '../lib/tracking';

export default function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const stored = getStoredConsent();
    if (stored) {
      applyConsent(stored === 'granted');
      track('consent_restored', { consent: stored });
    } else {
      setOpen(true);
    }
    const reopen = () => setOpen(true);
    window.addEventListener('lamec:open-consent', reopen);
    return () => window.removeEventListener('lamec:open-consent', reopen);
  }, []);

  if (!open) return null;
  const choose = (v: 'granted' | 'denied') => {
    storeConsent(v);
    track('consent_update', { consent: v });
    setOpen(false);
  };

  return (
    <div className="lamec-cookie" role="dialog" aria-live="polite" aria-label="Préférences de cookies">
      <p>
        Nous utilisons des cookies de mesure d’audience et de publicité (Google Analytics, Google Ads) pour améliorer
        le site et mesurer l’efficacité de nos annonces. Vous pouvez accepter ou refuser.{' '}
        <a href="/confidentialite">En savoir plus</a>
      </p>
      <div className="lamec-cookie-actions">
        <button type="button" className="ghost" onClick={() => choose('denied')}>
          Refuser
        </button>
        <button type="button" onClick={() => choose('granted')}>
          Accepter
        </button>
      </div>
    </div>
  );
}
