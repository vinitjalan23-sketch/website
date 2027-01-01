// public/phones me rakhi photos ki list banata hai. File ka naam: "BRAND MODEL.jpg"
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '../public/phones');
const out = {};
for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
  const m = f.match(/^(.*)\.(jpe?g|png|webp)$/i);
  if (m) out[m[1].toLowerCase().replace(/[^a-z0-9+]/g, '')] = f;
}
fs.writeFileSync(path.join(__dirname, '../src/data/photos.json'), JSON.stringify(out));
console.log(`Photos: ${Object.keys(out).length}`);
