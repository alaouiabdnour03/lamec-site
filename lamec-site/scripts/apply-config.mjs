// Génère index.html, public/robots.txt et public/sitemap.xml à partir de site.config.json.
// Lancé automatiquement avant `npm run dev` et `npm run build`.
import { readFileSync, writeFileSync } from 'node:fs';

const cfg = JSON.parse(readFileSync('site.config.json', 'utf8'));
const site = String(cfg.siteUrl || '').replace(/\/+$/, '');
const gtm = String(cfg.gtmId || '').trim();
if (!/^https?:\/\//.test(site)) throw new Error('site.config.json : "siteUrl" doit commencer par https://');
if (gtm && !/^GTM-[A-Z0-9]+$/.test(gtm)) throw new Error('site.config.json : "gtmId" doit ressembler à GTM-ABC1234');

const head = gtm
  ? `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');</script>`
  : '<!-- GTM non configuré : renseignez "gtmId" dans site.config.json -->';
const body = gtm
  ? `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${gtm}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`
  : '';
const today = new Date().toISOString().slice(0, 10);

const fill = (s) =>
  s.replaceAll('{{SITE_URL}}', site).replaceAll('{{TODAY}}', today).replace('{{GTM_HEAD}}', head).replace('{{GTM_BODY}}', body);

writeFileSync('index.html', fill(readFileSync('templates/index.template.html', 'utf8')));
writeFileSync('public/robots.txt', fill(readFileSync('templates/robots.template.txt', 'utf8')));
writeFileSync('public/sitemap.xml', fill(readFileSync('templates/sitemap.template.xml', 'utf8')));
console.log(`✔ Config appliquée (domaine : ${site}, GTM : ${gtm || 'non configuré'})`);
