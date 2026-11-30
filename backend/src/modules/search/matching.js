// Règles de correspondance : exact > une lettre de différence > commence par > contient.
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
module.exports = { norm, score };
