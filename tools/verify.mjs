// Compares js/astro.js with JPL Horizons. Usage: node tools/verify.mjs
// Fetches apparent geocentric ecliptic longitude/latitude of date from ssd.jpl.nasa.gov.
import { createRequire } from 'node:module';
globalThis.Astronomy = createRequire(import.meta.url)('../vendor/astronomy.browser.min.js');
const { position, wrap } = await import('../js/astro.js');
const IDS = { Sun: '10', Moon: '301', Mercury: '199', Venus: '299', Mars: '499', Jupiter: '599', Saturn: '699', Uranus: '799', Neptune: '899', Pluto: '999', Chiron: '2060;' };
let worst = 0;
for (const [body, id] of Object.entries(IDS)) {
  const q = new URLSearchParams({ format: 'text', COMMAND: `'${id}'`, EPHEM_TYPE: "'OBSERVER'", CENTER: "'500@399'", START_TIME: "'1960-01-01'", STOP_TIME: "'2060-01-01'", STEP_SIZE: "'997d'", QUANTITIES: "'31'", CSV_FORMAT: "'YES'", ANG_FORMAT: "'DEG'" });
  const text = await (await fetch('https://ssd.jpl.nasa.gov/api/horizons.api?' + q)).text();
  const rows = text.split('$$SOE')[1].split('$$EOE')[0].trim().split('\n');
  let dl = 0, db = 0;
  for (const r of rows) {
    const c = r.split(','), p = position(body, Date.parse(c[0].trim().replace(/-(\w+)-(\d+) /, ' $1 $2 ') + ' UTC'));
    dl = Math.max(dl, Math.abs(wrap(p.lon - +c[3])) * 3600);
    db = Math.max(db, Math.abs(p.lat - +c[4]) * 3600);
  }
  worst = Math.max(worst, dl, db);
  console.log(body.padEnd(8), `${rows.length} dates, worst error: longitude ${dl.toFixed(1)}", latitude ${db.toFixed(1)}"`);
}
console.log(`Worst overall: ${worst.toFixed(1)} arcseconds (60 arcseconds = 1/60 degree)`);
process.exit(worst < 60 ? 0 : 1);
