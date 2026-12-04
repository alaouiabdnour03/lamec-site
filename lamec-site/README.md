# LAMEC – site web (prêt pour Google Ads)

## 1. Avant la mise en ligne (3 choses seulement)
1. **Ouvrez `site.config.json`** (racine du projet) et remplissez : `siteUrl` (votre domaine), `gtmId` (quand vous aurez créé Tag Manager), et vos numéros légaux `rc`, `ice`, `if`, `patente`, `cnss`, `capital`, `legalForm`, `cndp`. Ce que vous laissez vide est automatiquement **masqué** sur les pages légales. Le reste (index.html, robots.txt, sitemap.xml, snippet GTM) est généré tout seul au lancement de `npm run dev` / `npm run build`. Ne modifiez pas `index.html` à la main : modifiez `templates/index.template.html`.
2. `cp .env.example .env.local` puis collez votre clé gratuite **Web3Forms** (https://web3forms.com, e-mail : Contact@lameconseil.com). Ajoutez la même variable `VITE_WEB3FORMS_KEY` dans Vercel → Settings → Environment Variables.
3. `npm install --legacy-peer-deps && npm run build`, puis déploiement Vercel.

## 2. Événements envoyés au dataLayer
| Événement | Quand | Usage Google Ads |
|---|---|---|
| `generate_lead` (`form_name`: devis / rdv) | Après confirmation serveur de l'envoi | **Conversion principale** |
| `click_phone` | Clic sur un lien `tel:` | Conversion secondaire |
| `click_whatsapp` | Clic sur un lien `wa.me` | Conversion secondaire |
| `click_email` | Clic sur un lien `mailto:` | Observation |
| `simulator_to_devis` | Clic « devis » depuis le simulateur | Audience / observation |
| `consent_update` | Choix de la bannière cookies | Technique |

## 3. Configuration GTM (≈ 20 min)
1. **Consent Mode** : le site envoie déjà « refusé » par défaut. Dans GTM → Admin → Container settings → cochez *Enable consent overview*. Chaque balise Google doit avoir « Aucun consentement supplémentaire requis » (les balises Google gèrent le Consent Mode seules).
2. **Variables** : Data Layer Variable `form_name`.
3. **Déclencheurs** (Custom Event) : `generate_lead`, `click_phone`, `click_whatsapp`, `click_email`.
4. **Balises** :
   - *Google Tag* GA4 (ID G-…) – déclencheur Initialization – All Pages.
   - *GA4 Event* pour chacun des 4 événements (nom identique).
   - *Conversion Linker* – All Pages.
   - *Google Ads Conversion Tracking* ×2 : `generate_lead` (ID + libellé de la conversion « Demande de devis/RDV ») et `click_phone`/`click_whatsapp` (conversion secondaire).
5. **Aperçu** GTM sur le site : soumettre un faux devis → `generate_lead` doit se déclencher UNE seule fois. Puis **Publier**.
6. GA4 → Admin → Événements → marquer `generate_lead` comme *événement clé*, puis lier GA4 à Google Ads.

## 4. Test final
- Devis + RDV : e-mail bien reçu, message de succès affiché.
- Couper le réseau et envoyer : le message d'erreur avec Appeler/WhatsApp apparaît, AUCUNE conversion n'est comptée.
- Bannière cookies : « Refuser » puis « Gérer les cookies » (pied de page) fonctionne.
- PageSpeed Insights mobile > 80.
