/**
 * Vite-Plugin fuer die Auffindbarkeit bei Google. Laeuft beim Bauen mit:
 *
 *   - sitemap.xml: alle Seiten und jedes sichtbare Projekt. Neue Projekte
 *     kommen von allein dazu, `versteckt: true` bleibt draussen.
 *   - Personendaten (schema.org) auf der Startseite und auf "Ueber mich",
 *     damit Google PREJNI und den vollen Namen derselben Person zuordnet.
 *
 * Alle Angaben kommen aus src/data/ — hier muss nichts gepflegt werden.
 */

import { site, categories } from '../src/data/site.js';
import { LOADERS } from '../src/scripts/lib/bereiche.js';

const escapeXml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

async function sitemap(basis) {
  const adressen = [basis, `${basis}ueber.html`];

  for (const { slug, href } of categories) {
    adressen.push(basis + href);
    const { projects } = await LOADERS[slug]();
    for (const projekt of projects) {
      if (!projekt.versteckt) adressen.push(`${basis}projekt.html?id=${slug}/${projekt.slug}`);
    }
  }

  const eintraege = adressen.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${eintraege.join('\n')}
</urlset>
`;
}

function person(basis) {
  const { ueber } = site;
  return {
    '@type': 'Person',
    '@id': `${basis}#person`,
    name: ueber.name,
    alternateName: ueber.kuerzel,
    jobTitle: ueber.rolle,
    url: basis,
    sameAs: [ueber.instagram.href],
  };
}

/** Der Inhalt des JSON-LD-Blocks, oder null fuer Seiten ohne Personendaten. */
function personendaten(seite, basis) {
  if (seite === '/index.html') return person(basis);
  if (seite === '/ueber.html') {
    return { '@type': 'ProfilePage', url: `${basis}ueber.html`, mainEntity: person(basis) };
  }
  return null;
}

export function google() {
  let basis;

  return {
    name: 'portfolio-google',

    configResolved(config) {
      basis = site.domain + config.base;
    },

    transformIndexHtml(html, { path }) {
      const daten = personendaten(path, basis);
      if (!daten) return [];
      return [
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          // "<" maskieren, damit kein Text den Skriptblock vorzeitig schliesst.
          children: JSON.stringify({ '@context': 'https://schema.org', ...daten }).replace(
            /</g,
            '\\u003c',
          ),
          injectTo: 'head',
        },
      ];
    },

    async generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: await sitemap(basis) });
    },
  };
}
