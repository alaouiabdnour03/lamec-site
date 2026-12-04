import { COMPANY } from '../lib/company';

const WA_TEXT = encodeURIComponent('Bonjour, je souhaite un devis pour mon entreprise.');

export default function MobileCallBar() {
  return (
    <div className="lamec-mobilebar" role="region" aria-label="Contact rapide">
      <a href={`tel:${COMPANY.phoneRaw}`} className="call">
        Appeler
      </a>
      <a href={`https://wa.me/${COMPANY.phoneRaw.replace('+', '')}?text=${WA_TEXT}`} className="wa" target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
    </div>
  );
}
