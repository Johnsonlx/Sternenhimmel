/** Baut quelle/sterne.json aus dem HYG-Katalog (CC BY-SA 4.0) und d3-celestial (BSD 3-Clause).
 *  Aufruf: node werkzeuge/sterne.mjs <hygdata_v41.csv> */
import { readFileSync, writeFileSync } from 'node:fs';
const csv = readFileSync(process.argv[2], 'utf8').trim().split('\n');
const zeile = z => { const a = []; let t = '', q = false; for (const c of z) { if (c === '"') q = !q; else if (c === ',' && !q) { a.push(t); t = ''; } else t += c; } a.push(t); return a; };
const kopf = zeile(csv[0]), K = n => kopf.indexOf(n);
const [RA, DE, DI, MA, CI, PR, CO, BA] = ['ra', 'dec', 'dist', 'mag', 'ci', 'proper', 'con', 'bayer'].map(K);
const s = csv.slice(2).map(zeile).filter(z => +z[MA] <= 6.5).sort((a, b) => a[MA] - b[MA]);
const namen = {}, bild = [], werte = [];
s.forEach((z, i) => {
  const d = +z[DI] >= 99999 ? 0 : Math.round(+z[DI] * 3.26156 * 10);
  werte.push(Math.round(+z[RA] * 15 * 100), Math.round(+z[DE] * 100), Math.round(+z[MA] * 100), Math.round((+z[CI] || 0) * 100), d);
  if (z[PR]) namen[i] = z[PR]; if (z[BA] && !z[PR] && +z[MA] < 4.6) namen[i] = '~' + z[BA]; bild.push(z[CO]);
});
const cel = n => JSON.parse(readFileSync(`node_modules/d3-celestial/data/${n}.json`)).features;
const kurz = [...new Set(bild)], b = bild.map(x => kurz.indexOf(x));
const bilder = {}; for (const f of cel('constellations')) { const id = f.id; bilder[id] = [f.properties.de, ...(f.geometry.coordinates.map(v => +v.toFixed(1)))]; }
const linien = cel('constellations.lines').flatMap(f => f.geometry.coordinates.map(l => l.flat().map(v => Math.round(v * 100))));
// Milchstraße: Punkte, zufällig (mit festem Startwert) in die Helligkeitsstufen gestreut
const mw = cel('mw').map(f => f.geometry.coordinates.flat());
let sa = 7; const zf = () => (sa = (sa * 16807) % 2147483647) / 2147483647;
// Gezählt wird entlang des Meridians bis zum Himmelsnordpol, der sicher außerhalb liegt. So stören die Ränder bei 180 Grad nicht.
const weit = d => ((d + 540) % 360) - 180;
const drin = (ringe, x, y) => { let i = false; for (const r of ringe) for (let a = 0, c = r.length - 1; a < r.length; c = a++) { const p = weit(r[a][0] - x), q = weit(r[c][0] - x); if ((p > 0) !== (q > 0) && Math.abs(p - q) < 180 && r[c][1] + (r[a][1] - r[c][1]) * (0 - q) / (p - q) > y) i = !i; } return i; };
const milch = []; let probe = [0, 0];
for (let n = 0; n < 90000 && milch.length < 3 * 7000; n++) { const x = zf() * 360 - 180, y = Math.asin(zf() * 2 - 1) * 57.29578; let st = 0; for (const e of mw) if (drin(e, x, y)) st++; if (!st) continue; probe[0]++; const sb = Math.sin(y / 57.29578) * Math.sin(27.13 / 57.29578) + Math.cos(y / 57.29578) * Math.cos(27.13 / 57.29578) * Math.cos((x - 192.86) / 57.29578); if (Math.abs(sb) < .45) probe[1]++; if (zf() < .22 + st * .17) milch.push(Math.round(x * 10), Math.round(y * 10), st); }
console.log('Anteil nahe der galaktischen Ebene', probe[1] / probe[0]);
writeFileSync('quelle/sterne.json', JSON.stringify({ werte, namen, kurz, b, bilder, linien, milch }));
console.log(s.length, 'Sterne', Object.keys(namen).length, 'Namen', milch.length / 3, 'Milchstraße', Object.keys(bilder).length);
const zeig = n => { const z = s.find(z => z[PR] === n); console.log(n, z && (z[DI] * 3.26156).toFixed(0), z?.[MA]); }; ['Sirius', 'Vega', 'Deneb', 'Betelgeuse', 'Alcyone', 'Polaris', 'Rigel', 'Aldebaran', 'Arcturus'].forEach(zeig);
