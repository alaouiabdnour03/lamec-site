import { getAttribution } from './tracking';

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

/**
 * Envoie la demande par e-mail au cabinet via Web3Forms (clé publique par conception).
 * Retourne true uniquement si le serveur confirme l'envoi → c'est à ce moment que la conversion est comptée.
 */
export async function submitLead(kind: 'devis' | 'rdv', fields: Record<string, string>): Promise<boolean> {
  if (!ACCESS_KEY) {
    console.error('VITE_WEB3FORMS_KEY manquante : ajoutez-la dans .env.local et dans Vercel.');
    return false;
  }
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject: `[Site LAMEC] ${kind === 'devis' ? 'Demande de devis' : 'Demande de rendez-vous'} – ${fields.nom || ''}`,
        from_name: 'Site LAMEC',
        botcheck: '',
        type_demande: kind,
        ...fields,
        ...getAttribution(),
        page: window.location.href,
      }),
    });
    const data = await res.json().catch(() => ({}));
    return res.ok && data.success === true;
  } catch {
    return false;
  }
}
