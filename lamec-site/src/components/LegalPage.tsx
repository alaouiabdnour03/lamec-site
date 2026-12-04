import { useEffect } from 'react';
import { COMPANY } from '../lib/company';
import CookieBanner from './CookieBanner';

export default function LegalPage({ kind }: { kind: 'mentions' | 'confidentialite' }) {
  useEffect(() => {
    document.title =
      kind === 'mentions' ? 'Mentions légales – LAMEC' : 'Politique de confidentialité – LAMEC';
    window.scrollTo(0, 0);
  }, [kind]);

  return (
    <main className="lamec-legal">
      <a className="back" href="/">← Retour au site</a>
      {kind === 'mentions' ? <Mentions /> : <Privacy />}
      <p className="upd">Dernière mise à jour : {COMPANY.updated}</p>
      <CookieBanner />
    </main>
  );
}

function Mentions() {
  const c = COMPANY;
  const ids = [
    c.rc && `RC : ${c.rc}`,
    c.ice && `ICE : ${c.ice}`,
    c.if && `IF : ${c.if}`,
    c.patente && `Taxe professionnelle : ${c.patente}`,
    c.cnss && `CNSS : ${c.cnss}`,
  ].filter(Boolean) as string[];
  return (
    <>
      <h1>Mentions légales</h1>
      <h2>Éditeur du site</h2>
      <p>
        {c.name}
        {c.legalForm ? `, ${c.legalForm}` : ''}
        {c.capital ? ` au capital de ${c.capital}` : ''}.<br />
        Siège : {c.address}<br />
        {ids.length > 0 && (
          <>
            {ids.join(' – ')}
            <br />
          </>
        )}
        Téléphone : <a href={`tel:${c.phoneRaw}`}>{c.phone}</a> – E-mail : <a href={`mailto:${c.email}`}>{c.email}</a>
      </p>
      <h2>Directeur de la publication</h2>
      <p>{c.director}{c.directorTitle ? `, ${c.directorTitle}` : ''}.</p>
      <h2>Hébergement</h2>
      <p>{c.host}</p>
      <h2>Propriété intellectuelle</h2>
      <p>
        L’ensemble des contenus du site (textes, logo, images, structure) est la propriété de {c.brand} ou de ses
        partenaires et ne peut être reproduit sans autorisation écrite préalable.
      </p>
      <h2>Responsabilité</h2>
      <p>
        Les informations et le simulateur économique du site sont fournis à titre indicatif et ne constituent ni un
        conseil fiscal personnalisé ni un engagement. Une analyse de votre situation par le cabinet reste nécessaire.
      </p>
      <h2>Données personnelles</h2>
      <p>Consultez notre <a href="/confidentialite">politique de confidentialité</a>.</p>
    </>
  );
}

function Privacy() {
  const c = COMPANY;
  return (
    <>
      <h1>Politique de confidentialité</h1>
      <p>
        {c.brand} traite vos données personnelles conformément à la loi marocaine n° 09-08 relative à la protection des
        personnes physiques à l’égard du traitement des données à caractère personnel, sous le contrôle de la CNDP.
        {c.cndp ? ` Référence de déclaration : ${c.cndp}.` : ''}
      </p>
      <h2>Responsable du traitement</h2>
      <p>{c.name} – {c.address} – <a href={`mailto:${c.email}`}>{c.email}</a>.</p>
      <h2>Données collectées et finalités</h2>
      <ul>
        <li>
          <b>Formulaires de devis et de rendez-vous</b> : nom, société, téléphone, e-mail, besoin exprimé, créneau
          souhaité. Finalité : répondre à votre demande et vous proposer nos services.
        </li>
        <li>
          <b>Origine de la visite</b> : identifiant publicitaire Google (gclid) et paramètres UTM, conservés le temps de
          la session et joints à votre demande afin de mesurer l’efficacité de nos annonces.
        </li>
        <li>
          <b>Mesure d’audience et publicité</b> (uniquement si vous les acceptez) : pages vues, clics sur téléphone /
          WhatsApp / e-mail, via Google Analytics et Google Ads.
        </li>
      </ul>
      <h2>Base légale</h2>
      <p>Votre consentement (cookies, formulaires) et notre intérêt légitime à répondre aux demandes reçues.</p>
      <h2>Destinataires et transferts</h2>
      <p>
        Les données sont destinées au cabinet. Elles transitent par des prestataires techniques : Web3Forms (envoi des
        formulaires par e-mail), Google (mesure d’audience et publicité), Vercel (hébergement), WhatsApp si vous nous
        écrivez par ce canal. Certains sont situés hors du Maroc ; aucun de vos renseignements n’est vendu.
      </p>
      <h2>Durée de conservation</h2>
      <p>Demandes de contact : 3 ans maximum après le dernier échange. Cookies : 13 mois maximum.</p>
      <h2>Cookies</h2>
      <p>
        Aucun cookie de mesure ou de publicité n’est déposé avant votre accord. Vous pouvez modifier votre choix à tout
        moment :{' '}
        <button type="button" className="linklike" onClick={() => window.dispatchEvent(new Event('lamec:open-consent'))}>
          gérer mes cookies
        </button>
        .
      </p>
      <h2>Vos droits</h2>
      <p>
        Vous disposez d’un droit d’accès, de rectification et d’opposition (articles 7 à 9 de la loi 09-08). Écrivez-nous
        à <a href={`mailto:${c.email}`}>{c.email}</a>. Vous pouvez aussi saisir la CNDP (cndp.ma).
      </p>
    </>
  );
}
