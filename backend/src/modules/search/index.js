// Module SEARCH : recherche, filtres, tri, pagination. Lit le catalogue via son interface publique.
const catalog = require('../catalog');
const { norm, score } = require('./matching');
const { json } = require('../../shared/http');

function search(p) {
  const t0 = process.hrtime.bigint();
  const q = norm(p.get('q') || ''), cat = p.get('category') || '';
  const min = p.get('min') ? +p.get('min') : null, max = p.get('max') ? +p.get('max') : null;
  const sort = p.get('sort') || 'relevance', dir = p.get('order') === 'desc' ? -1 : 1;
  const page = Math.max(1, +p.get('page') || 1), size = 6;
  const r = catalog.listServices()
    .map(s => ({ s, sc: q ? Math.max(score(s.name, q) * 10, score(s.desc, q)) : 1 })).filter(x => x.sc > 0)
    .filter(x => !cat || x.s.cat === cat)
    .filter(x => min === null || x.s.price >= min).filter(x => max === null || x.s.price <= max)
    .filter(x => p.get('available') !== 'true' || x.s.available);
  const by = {
    relevance: (a, b) => b.sc - a.sc || b.s.available - a.s.available,
    price: (a, b) => (a.s.price - b.s.price) * dir,
    new: (a, b) => a.s.added.localeCompare(b.s.added) * -dir,
    availability: (a, b) => (b.s.available - a.s.available) * dir,
  };
  r.sort(by[sort] || by.relevance);
  return { total: r.length, page, pages: Math.max(1, Math.ceil(r.length / size)),
    items: r.slice((page - 1) * size, page * size).map(x => x.s), ms: Number(process.hrtime.bigint() - t0) / 1e6 };
}

const routes = [
  { method: 'GET', path: '/api/search', handler: (req, res, url) => json(res, search(url.searchParams)) },
];
module.exports = { name: 'search', search, routes };
