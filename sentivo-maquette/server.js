// API + serveur statique, sans dépendance : `node server.js` puis http://localhost:3000
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = process.env.PORT || 3000;

// ---- Données (simulent ce que le back-office modifiera) ----
const CATEGORIES = [
  { id: 'soc', name: 'SOC', desc: 'Supervision et analyse des alertes de sécurité, en continu.' },
  { id: 'edr', name: 'EDR', desc: 'Détection et réponse sur les postes et serveurs.' },
  { id: 'xdr', name: 'XDR', desc: 'Corrélation des signaux sur tout le système d\'information.' },
];
// price = € HT / utilisateur / mois
const SERVICES = [
  { id: 1, name: 'Sentivo SOC Essentiel', cat: 'soc', price: 9, available: true, added: '2026-01-12', trial: true, desc: 'Surveillance des journaux et alertes de premier niveau.', features: ['Collecte de logs', 'Alertes par e-mail', 'Support jours ouvrés'] },
  { id: 2, name: 'Sentivo SOC Standard', cat: 'soc', price: 19, available: true, added: '2026-02-03', trial: true, desc: 'Analyse des incidents et tableaux de bord en temps réel.', features: ['Corrélation d\'événements', 'Tableaux de bord', 'Gestion des incidents'] },
  { id: 3, name: 'Sentivo SOC Premium', cat: 'soc', price: 34, available: false, added: '2026-03-20', trial: false, desc: 'Centre de supervision étendu avec temps de réponse garanti.', features: ['SLA temps de réponse', 'Rapports mensuels', 'Intégration SIEM'] },
  { id: 4, name: 'Sentivo EDR Essentiel', cat: 'edr', price: 6, available: true, added: '2026-01-25', trial: true, desc: 'Protection des postes contre les menaces connues.', features: ['Antivirus nouvelle génération', 'Quarantaine', 'Console web'] },
  { id: 5, name: 'Sentivo EDR Pro', cat: 'edr', price: 12, available: true, added: '2026-04-08', trial: true, desc: 'Détection comportementale et isolation automatique des postes.', features: ['Analyse comportementale', 'Isolation de poste', 'Protection multi-terminaux'] },
  { id: 6, name: 'Sentivo EDR Avancé', cat: 'edr', price: 18, available: true, added: '2026-06-15', trial: false, desc: 'Chasse aux menaces et investigation à distance sur les terminaux.', features: ['Threat hunting', 'Investigation à distance', 'API d\'intégration'] },
  { id: 7, name: 'Sentivo XDR Essentiel', cat: 'xdr', price: 14, available: true, added: '2026-02-18', trial: true, desc: 'Vue unifiée des postes, du réseau et de la messagerie.', features: ['Corrélation multi-sources', 'Alertes priorisées', 'Console unique'] },
  { id: 8, name: 'Sentivo XDR Pro', cat: 'xdr', price: 24, available: true, added: '2026-05-05', trial: true, desc: 'Réponse automatisée aux incidents sur l\'ensemble du système d\'information.', features: ['Playbooks automatisés', 'Cloud et SaaS', 'Support 24/7'] },
  { id: 9, name: 'Sentivo XDR Entreprise', cat: 'xdr', price: 39, available: false, added: '2026-07-01', trial: false, desc: 'Déploiement à grande échelle, licences limitées.', features: ['Multi-sites', 'SLA renforcé', 'Gestion des licences dédiée'] },
];
const HOME = { // modifiable via le futur back-office
  carousel: [
    { title: 'Détectez avant que ça compte', text: 'SOC, EDR et XDR achetés en ligne, activés en quelques minutes.', cta: 'Voir le catalogue', cat: '', color: '#1F5EFF' },
    { title: 'Essayez 14 jours, sans carte', text: 'Testez nos offres sur vos postes avant de vous abonner.', cta: 'Essayer un EDR', cat: 'edr', color: '#0B7A75' },
    { title: 'Une vue unique des menaces', text: 'Le XDR relie vos postes, votre réseau et votre messagerie.', cta: 'Découvrir le XDR', cat: 'xdr', color: '#6B3FA0' },
  ],
  text: 'Sentivo édite des solutions de sécurité pour les entreprises. Prix hors taxes, par utilisateur et par mois.',
  topIds: [5, 8, 2, 4, 7, 1],
};

// ---- Recherche : exact > 1 caractère de différence > commence par > contient ----
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
function oneOff(a, b) {
  const d = a.length - b.length; if (a === b || Math.abs(d) > 1) return false;
  let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
  if (d === 0) return a.slice(i + 1) === b.slice(i + 1);
  return d > 0 ? a.slice(i + 1) === b.slice(i) : b.slice(i + 1) === a.slice(i);
}
function score(text, q) {
  const t = norm(text), words = t.split(/\W+/).filter(Boolean);
  if (t === q || words.includes(q)) return 4; // exact (titre entier ou mot entier)
  if (q.length >= 3 && (oneOff(t, q) || words.some(w => w.length >= 3 && oneOff(w, q)))) return 3;
  if (t.startsWith(q)) return 2;
  return t.includes(q) ? 1 : 0;
}
function search(p) {
  const t0 = process.hrtime.bigint();
  const q = norm(p.get('q') || ''), cat = p.get('category') || '';
  const min = p.get('min') ? +p.get('min') : null, max = p.get('max') ? +p.get('max') : null;
  const sort = p.get('sort') || 'relevance', dir = p.get('order') === 'desc' ? -1 : 1;
  const page = Math.max(1, +p.get('page') || 1), size = 6;
  let r = SERVICES.map(s => ({ s, sc: q ? Math.max(score(s.name, q) * 10, score(s.desc, q)) : 1 })).filter(x => x.sc > 0)
    .filter(x => !cat || x.s.cat === cat)
    .filter(x => min === null || x.s.price >= min).filter(x => max === null || x.s.price <= max)
    .filter(x => p.get('available') !== 'true' || x.s.available);
  const by = {
    relevance: (a, b) => b.sc - a.sc || b.s.available - a.s.available,
    price: (a, b) => (a.s.price - b.s.price) * dir,
    new: (a, b) => a.s.added.localeCompare(b.s.added) * -dir, // asc = plus récent d'abord
    availability: (a, b) => (b.s.available - a.s.available) * dir,
  };
  r.sort(by[sort] || by.relevance);
  const total = r.length;
  return { total, page, pages: Math.max(1, Math.ceil(total / size)), items: r.slice((page - 1) * size, page * size).map(x => x.s),
    ms: Number(process.hrtime.bigint() - t0) / 1e6 };
}

// ---- HTTP ----
const json = (res, data, code = 200) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(data)); };
http.createServer((req, res) => {
  const u = new URL(req.url, 'http://localhost');
  if (u.pathname === '/api/home') return json(res, { ...HOME, categories: CATEGORIES, top: HOME.topIds.map(id => SERVICES.find(s => s.id === id)) });
  if (u.pathname === '/api/search') return json(res, search(u.searchParams));
  if (u.pathname.startsWith('/api/')) return json(res, { error: 'Not found' }, 404);
  fs.readFile(path.join(__dirname, 'public', 'index.html'), (e, buf) => {
    if (e) { res.writeHead(500); return res.end('index.html introuvable'); }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(buf);
  });
}).listen(PORT, () => console.log(`Sentivo maquette : http://localhost:${PORT}`));
