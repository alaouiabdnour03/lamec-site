// Les données viennent de site.config.json (à la racine du projet) : modifiez ce fichier-là, pas celui-ci.
import cfg from '../../site.config.json';

export const SITE_URL: string = cfg.siteUrl;

export const COMPANY = {
  ...cfg,
  brand: 'LAMEC',
  host: 'Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis – vercel.com',
};
