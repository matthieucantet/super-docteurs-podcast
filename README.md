# Dr Matthieu Cantet
Le projet Cloudflare Pages matthieucantet utilise la branche refonte-matthieu-cantet. La branche main reste liée à Super Docteurs.
Node 22.12+ ou 24. npm ci puis npm run build. Cloudflare Pages : sortie dist, sans répertoire racine supplémentaire. Prévisualisation locale : npm run preview.
Ne pas publier de coordonnées privées. Prévoir une ligne dédiée à HEYDOC pour les mentions légales.
seo.mjs vérifie la branche et le domaine de déploiement CF_PAGES_URL du projet. Les autres builds restent en noindex. Pour bloquer temporairement l’indexation, définir SITE_PUBLIC=non et reconstruire. Les mentions légales restent accessibles hors sitemap avec noindex.
Après vérification HTTPS sur matthieucantet.com, rediriger en 301 les anciens domaines nu et www vers le nouveau domaine en préservant les paramètres et le chemin, après inventaire des anciennes URL. Tester les anciennes ancres. Déclarer le changement dans Search Console et soumettre /sitemap.xml. Garder les redirections au moins un an.
