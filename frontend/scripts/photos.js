// public/phones ki photos ki list. Naam: "BRAND MODEL.jpg", aur photo: "BRAND MODEL (2).jpg",
// colour wali: "BRAND MODEL_Colour.jpg", "BRAND MODEL_Colour (2).jpg"
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '../public/phones');
const clean = (s) => s.toLowerCase().replace(/[^a-z0-9+]/g, '');
const out = {};
const files = fs.existsSync(dir) ? fs.readdirSync(dir).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })) : [];
for (const f of files) {
  const m = f.match(/^(.*?)(?:\s*\((\d+)\))?\.(jpe?g|png|webp)$/i);
  if (!m) continue;
  const [model, colour = ''] = m[1].split('_');
  const byColour = (out[clean(model)] = out[clean(model)] || {});
  (byColour[clean(colour)] = byColour[clean(colour)] || [])[m[2] ? 'push' : 'unshift'](f);
}
fs.writeFileSync(path.join(__dirname, '../src/data/photos.json'), JSON.stringify(out));
console.log(`Photos wale model: ${Object.keys(out).length}`);
