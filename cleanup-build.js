/**
 * cleanup-build.js
 * Letzter Build-Schritt: entfernt die volle episodes.json aus dem Deploy.
 *
 * Sie wird beim Build gebraucht (von build-episode-list.js und
 * generate-episode-pages.js). Der Browser lädt nur die schlanke episodes-list.json.
 * So liegen die rohen Feed-/Audio-URLs nicht öffentlich auf der Website.
 *
 * Gelöscht wird nur beim Build auf Netlify (Variable NETLIFY=true). Netlify baut
 * selbst und veröffentlicht den ganzen Ordner (publish = "."); .gitignore schützt
 * dort nicht. Lokal bleibt die Datei liegen: Automatisierung/themen_index_build.py
 * liest daraus die veröffentlichten Folgen. Ins Git kommt sie wegen .gitignore nicht.
 */
const fs = require('fs');
const path = require('path');

const p = path.join(__dirname, 'assets', 'js', 'episodes.json');
if (process.env.NETLIFY !== 'true') {
  console.log('[cleanup-build] Lokaler Build: episodes.json bleibt für den Themen-Index liegen (per .gitignore nicht im Git).');
} else if (fs.existsSync(p)) {
  fs.unlinkSync(p);
  console.log('[cleanup-build] episodes.json (nur Build-Quelle) aus dem Deploy entfernt.');
} else {
  console.log('[cleanup-build] episodes.json nicht vorhanden – nichts zu tun.');
}
