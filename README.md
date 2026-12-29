# Altes Licht

Der echte Sternenhimmel über jedem Ort, live berechnet: 8.920 Sterne, Planeten, Mond, Zeitregler und ein Stern zum Geburtsjahr.

**Ansehen:** https://johnsonlx.github.io/Sternenhimmel/

## Ändern und veröffentlichen
Texte stehen in `quelle/index.html`, Farben und Schriften in `quelle/stil.css`.

```
npm install
npm run build
```

Der fertige Stand liegt danach in `seite/`. Sein Inhalt gehört auf den Zweig `gh-pages`, GitHub Pages zeigt ihn dann an.

Die Seite setzt keine Cookies, speichert nichts und lädt nichts von fremden Servern. Suchmaschinen sind noch ausgesperrt (`noindex` in `quelle/index.html`).

## Daten
- `quelle/sterne.json` entsteht mit `node werkzeuge/sterne.mjs <hygdata_v41.csv>`. Quelle: [HYG-Katalog](https://github.com/astronexus/HYG-Database), CC BY-SA 4.0. Die Datei steht unter derselben Lizenz. Sternbilder und Milchstraße: [d3-celestial](https://github.com/ofrohn/d3-celestial), BSD 3-Clause.
- `quelle/dateien/orte.json` entsteht mit `node werkzeuge/orte.mjs`. Quelle: [GeoNames](https://www.geonames.org), CC BY 4.0.
- Mondkarte: nach Aufnahmen der NASA, aus dem Projekt three.js.
- Positionen: [Astronomy Engine](https://github.com/cosinekitty/astronomy), MIT.

Schriften: SIL Open Font License 1.1, vom eigenen Server geladen.
