const mobiles = require('../../frontend/src/data/mobiles.json');

// Same id rule as frontend/src/components/Catalog/data.js
const clean = (s) => s.toLowerCase().replace(/[^a-z0-9+]/g, '');
const idOf = (m) => `${clean(`${m.b}${m.n}`)}-${m.k}${m.r}`;

// Price always comes from the catalog, never from the browser.
exports.findItem = (id, color) => {
    for (const m of mobiles) {
        if (idOf(m) !== id) continue;
        const v = m.v.find(([c]) => c === color);
        if (v) return { id, brand: m.b, model: m.n, color, price: v[1] };
    }
    return null;
};
